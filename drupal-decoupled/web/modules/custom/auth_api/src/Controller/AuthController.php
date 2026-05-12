<?php

namespace Drupal\auth_api\Controller;

use Drupal\Core\Controller\ControllerBase;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Drupal\user\Entity\User;
use Symfony\Component\DependencyInjection\ContainerInterface;
use Drupal\user\UserAuthInterface;

class AuthController extends ControllerBase {

  public function signup(Request $request) {
    $data = json_decode($request->getContent(), TRUE);

    // Basic validation
    if (empty($data['username']) || empty($data['email']) || empty($data['password'])) {
      return new JsonResponse([
        'status' => 'error',
        'message' => 'Missing required fields'
      ], 400);
    }

    // Check if user exists
    $users = user_load_by_name($data['username']);
    if ($users) {
      return new JsonResponse([
        'status' => 'error',
        'message' => 'Username already exists'
      ], 409);
    }

    $email_exists = user_load_by_mail($data['email']);
    if ($email_exists) {
      return new JsonResponse([
        'status' => 'error',
        'message' => 'Email already exists'
      ], 409);
    }

    // Create user
    $user = User::create();

    $user->setUsername($data['username']);
    $user->setEmail($data['email']);
    $user->setPassword($data['password']);
    $user->activate();

    $user->save();

    return new JsonResponse([
      'status' => 'success',
      'uid' => $user->id(),
      'message' => 'User created successfully'
    ]);
  }

  protected $userAuth;

  public function __construct(UserAuthInterface $user_auth) {
    $this->userAuth = $user_auth;
  }

  public static function create(ContainerInterface $container) {
    return new static(
      $container->get('user.auth')
    );
  }

  public function signin(Request $request) {
  $data = json_decode($request->getContent(), TRUE);

  $email = $data['email'] ?? null;
  $password = $data['password'] ?? null;

  if (!$email || !$password) {
    return new JsonResponse([
      'status' => 'error',
      'message' => 'Email and password required'
    ], 400);
  }

  // 1. Load user by email
  $users = \Drupal::entityTypeManager()
    ->getStorage('user')
    ->loadByProperties(['mail' => $email]);

  if (!$users) {
    return new JsonResponse([
      'status' => 'error',
      'message' => 'User not found'
    ], 404);
  }

  /** @var \Drupal\user\Entity\User $user */
  $user = reset($users);

  // 2. Authenticate using username (Drupal requirement)
  $uid = $this->userAuth->authenticate(
    $user->getAccountName(),
    $password
  );

  if (!$uid) {
    return new JsonResponse([
      'status' => 'error',
      'message' => 'Invalid credentials'
    ], 401);
  }
  
  $token = base64_encode($uid . '|' . time());

  return new JsonResponse([
    'status' => 'success',
    'uid' => $uid,
    'username' => $user->getAccountName(),
    'email' => $user->getEmail(),
    'token' => $token,
  ]);
}
}
