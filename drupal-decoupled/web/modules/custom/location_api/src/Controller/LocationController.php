<?php

namespace Drupal\location_api\Controller;

use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Drupal\Core\Controller\ControllerBase;

class LocationController extends ControllerBase {

  public function autocomplete(Request $request) {
    $query = $request->query->get('q');

    if (!$query) {
      return new JsonResponse([]);
    }

    $connection = \Drupal::database();

    // DISTINCT locations from properties
    $results = $connection->select('node__field_location', 'l')
      ->fields('l', ['field_location_value'])
      ->condition('l.field_location_value', '%' . $connection->escapeLike($query) . '%', 'LIKE')
      ->distinct()
      ->range(0, 10)
      ->execute()
      ->fetchCol();

    return new JsonResponse($results);
  }
}