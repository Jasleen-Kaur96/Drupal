<?php

namespace Drupal\property_api\Controller;

use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Drupal\node\Entity\Node;

class PropertyController {

  public function search(Request $request) {

    $uid = null;
    $user = null;

    // ----------------------------
    // AUTH CHECK (Bearer token)
    // ----------------------------
    $headers = $request->headers->get('Authorization');


\Drupal::logger('auth_debug')->notice('AUTH HEADER: ' . $headers);

    if ($headers && str_starts_with($headers, 'Bearer ')) {
  $token = str_replace('Bearer ', '', $headers);

  \Drupal::logger('auth_debug')->notice('RAW TOKEN: ' . $token);

  $decoded = base64_decode($token, true);

  \Drupal::logger('auth_debug')->notice('DECODED TOKEN: ' . $decoded);

  if ($decoded === false) {
    \Drupal::logger('auth_debug')->error('TOKEN DECODE FAILED');
  }

  $parts = explode('|', $decoded);
  $uid = $parts[0] ?? null;

  \Drupal::logger('auth_debug')->notice('UID EXTRACTED: ' . $uid);

      if ($uid) {
        $user = \Drupal\user\Entity\User::load($uid);
      }
    }

    $is_logged_in = $user !== null && $user->isActive();

    // optional coupon logic
    $coupon = $is_logged_in ? 'WELCOME10' : null;

    // ----------------------------
    // QUERY BUILD
    // ----------------------------
    $location = $request->query->get('location');

    $database = \Drupal::database();

    $query = $database->select('node_field_data', 'n');
    $query->fields('n', ['nid', 'title']);
    $query->condition('n.type', 'propertypage');
    $query->condition('n.status', 1);

    $query->leftJoin('node__field_location', 'l', 'l.entity_id = n.nid');

    if (!empty($location)) {
      $query->condition('l.field_location_value', '%' . $location . '%', 'LIKE');
    }

    $query->range(0, 20);

    $result = $query->execute()->fetchAll();

    // ----------------------------
    // FORMAT RESPONSE
    // ----------------------------
    $results = [];

    foreach ($result as $row) {

      $node = Node::load($row->nid);
      if (!$node) {
        continue;
      }

      $path = $node->toUrl()->toString();

      // image handling
      $image_url = null;

      if (
        $node->hasField('field_property_image') &&
        !$node->get('field_property_image')->isEmpty()
      ) {

        $media = $node->get('field_property_image')->entity;

        if (
          $media &&
          $media->hasField('field_media_image') &&
          !$media->get('field_media_image')->isEmpty()
        ) {

          $file = $media->get('field_media_image')->entity;

          if ($file) {
            $image_url = \Drupal::service('file_url_generator')
              ->generateAbsoluteString($file->getFileUri());
          }
        }
      }

      $results[] = [
        'id' => $row->nid,
        'title' => $row->title,
        'path' => $path,
        'location' => $node->get('field_location')->value ?? null,
        'image' => $image_url,

        // optional per-item coupon flag (frontend UX friendly)
        'coupon_available' => $is_logged_in,
      ];
    }

    // ----------------------------
    // FINAL RESPONSE
    // ----------------------------
    return new JsonResponse([
      'items' => $results,
      'coupon' => $coupon,
      'user' => $is_logged_in ? $user->getAccountName() : null,
    ]);
  }
}