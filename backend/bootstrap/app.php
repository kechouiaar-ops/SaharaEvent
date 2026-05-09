<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->alias([
            'role' => \App\Http\Middleware\RoleMiddleware::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->render(function (Throwable $e, \Illuminate\Http\Request $request) {
            if ($request->is('api/*') || $request->expectsJson()) {
                $statusCode = $e instanceof \Symfony\Component\HttpKernel\Exception\HttpExceptionInterface
                    ? $e->getStatusCode()
                    : 500;

                $response = [
                    'success' => false,
                    'message' => $e->getMessage() ?: 'Server Error',
                    'errors' => []
                ];

                if ($e instanceof \Illuminate\Validation\ValidationException) {
                    $response['message'] = 'Validation Error';
                    $response['errors'] = $e->errors();
                    $statusCode = 422;
                }

                if (config('app.debug')) {
                    $response['trace'] = $e->getTrace();
                }

                return response()->json($response, $statusCode);
            }
        });
    })->create();
