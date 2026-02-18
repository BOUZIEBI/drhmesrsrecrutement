<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use App\Models\Concourslance;
use App\Models\User;
use App\Http\Resources\UserResource;
use App\Http\Resources\ConcourslanceResource;
use Illuminate\Support\Facades\Password;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class PasswordResetLinkController extends Controller
{
    /**
     * Display the password reset link request view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/ForgotPassword', [
            'status' => session('status'),
        ]);
    }

    /**
     * Display the password reset link request view.
     */
    public function createpasswordforget(): Response
    {
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
        $periode_inscription_concours=false;
        if (now()->greaterThan($concoursrecemmentlance->date_debut_inscription) && $concoursrecemmentlance->date_fin_inscription->greaterThan(now()) ) {
            $periode_inscription_concours=true;
        }
        $user=Auth::user();
        return Inertia::render("Recrutement/Passwordforget", [
            'currentpage'=>"recrutementconnexion",
            'utilisateurConnecte'=>$user?new UserResource($user):null,
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
            'periode_inscription_concours'=>$periode_inscription_concours,
            'status' => session('status'),
        ]);

    }

    public function storepasswordforget(Request $request){

        $request->validate([
            'email' => 'required|email',
        ]);

        $utilisateur_existe=User::where('email',$request->email)->first();
        if (!$utilisateur_existe) {
            throw ValidationException::withMessages([
                'email' => "Cette adresse email n'existe pas dans le système ! ",
            ]);
        }

        $status = Password::sendResetLink(
            $request->only('email')
        );

        return $status === Password::RESET_LINK_SENT
            ? 
            back()->with('status', 'succes' )
            : 
            back()->with('status', "echec" );
    
    }

    /**
     * Handle an incoming password reset link request.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'email' => 'required|email',
        ]);

        // We will send the password reset link to this user. Once we have attempted
        // to send the link, we will examine the response then see the message we
        // need to show to the user. Finally, we'll send out a proper response.
        $status = Password::sendResetLink(
            $request->only('email')
        );

        if ($status == Password::RESET_LINK_SENT) {
            return back()->with('status', __($status));
        }

        return $status === Password::RESET_LINK_SENT
            ? 
            back()->with('status', 'Lien de réinitialisation envoyé par email' )
            : 
            back()->with('status', "Envoi d'email a echoué." );
        
    }
}
