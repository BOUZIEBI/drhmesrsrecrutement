<?php

use App\Http\Controllers\AccueilController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\ConfirmablePasswordController;
use App\Http\Controllers\Auth\EmailVerificationNotificationController;
use App\Http\Controllers\Auth\EmailVerificationPromptController;
use App\Http\Controllers\Auth\NewPasswordController;
use App\Http\Controllers\Auth\PasswordController;
use App\Http\Controllers\Auth\PasswordResetLinkController;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\Auth\VerifyEmailController;
use Illuminate\Support\Facades\Route;

Route::middleware('guest')->group(function () {
    Route::get('register', [RegisteredUserController::class, 'create'])
        ->name('register');

    Route::get('/recrutementsuperieur/connexion', [AccueilController::class, 'connexionrecrutement'])->name("recrutement.connexion");

    Route::post('register', [RegisteredUserController::class, 'store']);

    Route::get('/recrutementsuperieur/mot-de-passe-oublie', [PasswordResetLinkController::class, 'createpasswordforget'])->name('mot.de.passe.oublie');
    Route::post('/recrutementsuperieur/store.mot-de-passe-oublie', [PasswordResetLinkController::class, 'storepasswordforget'])->name('store.mot.de.passe.oublie');

    Route::get('login', [AuthenticatedSessionController::class, 'create'])->name('login');

    Route::get('/recrutementsuperieur/reinitialisation-password/{token}', [NewPasswordController::class, 'create'])->name('password.reset')->middleware('validresettoken');

    Route::post('reset-password', [NewPasswordController::class, 'store'])->name('password.store');

});

Route::middleware('auth')->group(function () {
    Route::get('verify-email', EmailVerificationPromptController::class)
        ->name('verification.notice');

    Route::get('verify-email/{id}/{hash}', VerifyEmailController::class)
        ->middleware(['signed', 'throttle:6,1'])
        ->name('verification.verify');

    Route::post('email/verification-notification', [EmailVerificationNotificationController::class, 'store'])
        ->middleware('throttle:6,1')
        ->name('verification.send');

    Route::get('confirm-password', [ConfirmablePasswordController::class, 'show'])
        ->name('password.confirm');

    Route::post('confirm-password', [ConfirmablePasswordController::class, 'store']);

    Route::put('password', [PasswordController::class, 'update'])->name('password.update');

    Route::get('sedeconnecter', [AuthenticatedSessionController::class, 'destroy'])->name('sedeconnecter');
    
});

Route::post('/portail/login', [AuthenticatedSessionController::class, 'store'])->name("seconnecter");
