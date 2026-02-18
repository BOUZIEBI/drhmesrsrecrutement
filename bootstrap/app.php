<?php

use Inertia\Inertia;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use App\Http\Middleware\ConfirmationemailMiddleware;
use App\Http\Middleware\CodeconfirmationvalideMiddleware;
use App\Http\Middleware\EspacecandidatMiddleware;
use App\Http\Middleware\EspacecontroleurMiddleware;
use App\Http\Middleware\EspaceadministrateurMiddleware;
use App\Http\Middleware\EspacesuperadministrateurMiddleware;
use App\Http\Middleware\ValidateResetPasswordToken;
use App\Http\Middleware\LockScreen;
//use App\Http\Middleware\securityheaders;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Illuminate\Auth\Middleware\RedirectIfAuthenticated;
use Illuminate\Auth\Middleware\Authenticate;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {

        RedirectIfAuthenticated::redirectUsing(function () {
            return route('recrutement.inscription'); // '/home', '/admin'
        });

        Authenticate::redirectUsing(function ($request) {
            return route('recrutement.inscription'); // 'home' ou '/login'
        });

        $middleware->web(append: [
            \App\Http\Middleware\HandleInertiaRequests::class,
            \App\Http\Middleware\LockScreen::class,
            //\App\Http\Middleware\securityheaders::class,
            \Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets::class,
        ]);

        $middleware->alias([
            'confirmationemail' => ConfirmationemailMiddleware::class,
            'codeconfirmationevalide' => CodeconfirmationvalideMiddleware::class,
            'espacecandidat'=>EspacecandidatMiddleware::class,
            'espacecontroleur'=>EspacecontroleurMiddleware::class,
            'espaceadministrateur'=>EspaceadministrateurMiddleware::class,
            'espacesuperadministrateur'=>EspacesuperadministrateurMiddleware::class,
            'validresettoken'=>ValidateResetPasswordToken::class,
        ]);

    })
    ->withExceptions(function (Exceptions $exceptions) {
        
        $exceptions->render(function (NotFoundHttpException $e, $request) {

            // Cas Inertia (React)
            return Inertia::render('NotFound')
                ->toResponse($request)
                ->setStatusCode(404);
                
        });


    })->create();
