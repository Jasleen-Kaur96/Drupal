<?php

namespace Drupal\property_api\Controller;

use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Drupal\node\Entity\Node;

class BookingController {

  public function book(Request $request) {
  $data = json_decode($request->getContent(), true);

  if (empty($data['property_id'])) {
    return new JsonResponse(['error' => 'Property ID required'], 400);
  }

  if (empty($data['checkin_date']) || empty($data['checkout_date'])) {
    return new JsonResponse(['error' => 'Check-in and checkout dates required'], 400);
  }

  $new_start = strtotime($data['checkin_date']);
  $new_end = strtotime($data['checkout_date']);

  if ($new_start > $new_end) {
    return new JsonResponse(['error' => 'Checkout must be after check-in'], 400);
  }

  $storage = \Drupal::entityTypeManager()->getStorage('node');

  // 🔥 STEP 1: Build query to detect overlap
  $query = $storage->getQuery()
    ->condition('type', 'booking')
    ->condition('field_property', $data['property_id'])
    ->accessCheck(FALSE);

  $query->condition('field_checkin_date', date('Y-m-d\TH:i:s', $new_end), '<=');
  $query->condition('field_checkout_date', date('Y-m-d\TH:i:s', $new_start), '>=');

  $conflict_nids = $query->execute();

  // 🔥 STEP 2: If any result exists → conflict
  if (!empty($conflict_nids)) {
    return new JsonResponse([
      'error' => 'This property is already booked for selected dates',
    ], 409);
  }

  // 🔥 STEP 3: Create booking
  $booking = Node::create([
    'type' => 'booking',
    'title' => 'Booking for property ' . $data['property_id'],
    'field_property' => $data['property_id'],
    'field_checkin_date' => date('Y-m-d\TH:i:s', $new_start),
    'field_checkout_date' => date('Y-m-d\TH:i:s', $new_end),
    'field_username' => $data['name'] ?? '',
    'field_email' => $data['email'] ?? '',
    'field_status' => 'pending',
    'status' => 1,
  ]);

  $booking->save();

  return new JsonResponse([
    'message' => 'Booking created',
    'booking_id' => $booking->id(),
  ]);
}
}