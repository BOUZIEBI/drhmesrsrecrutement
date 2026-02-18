<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProfileUpdateRequest;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use App\Http\Resources\UserResource;
use App\Http\Resources\SessionrecrutementResource;
use App\Http\Resources\ConcourslanceResource;
use App\Http\Services\GenerationmatriculeService;
use App\Models\Sessionrecrutement;
use App\Models\Concourslance;
use App\Models\Code_activation;
use App\Models\User;
use App\Http\Services\Constants;
use Illuminate\Support\Facades\Session;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use Carbon\Carbon;
use DB;

class ProfileController extends Controller
{

    // Le constructeur de la classe
    public function __construct()
    {
        // Code à exécuter lors de l'instanciation de la classe
        Session::forget("codeinscription");
        Session::forget("emailinscription");
    }
    
    public function index(Request $request): Response
    {
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
       
        return Inertia::render('Recrutement/Espacecandidat/EspaceCandidatAccueil', [
            'currentPage'=>"ACCUEIL",
            'utilisateurConnecte'=>new UserResource($user),
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
        ]);
    }

    public function index_controleur(Request $request): Response
    {
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
       
        return Inertia::render('Recrutement/Espacecontroleur/EspacecontroleurAccueil', [
            'currentPage'=>"ACCUEIL",
            'utilisateurConnecte'=>new UserResource($user),
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
        ]);
    }

    public function voirprofil(Request $request){
       
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
       
        return Inertia::render('Profile/Voirprofil', [
            'currentPage'=>"",
            'utilisateurConnecte'=>$user?new UserResource($user):null,
            'informationsUser'=>$user?new UserResource($user):null,
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
            'mustVerifyEmail' => $request->user() instanceof MustVerifyEmail,
            'status' => session('status'),
            'message_modification_email'=>session('message_modification_email')
        ]);

    }

    public function modifieremail(Request $request){
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
       
        return Inertia::render('Profile/ModifierEmail', [
            'currentPage'=>"",
            'utilisateurConnecte'=>$user?new UserResource($user):null,
            'informationsUser'=>$user?new UserResource($user):null,
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
            'mustVerifyEmail' => $request->user() instanceof MustVerifyEmail,
            'status' => session('status'),
        ]);
    }

    public function envoyeremail(Request $request){
      
        $utilisateur_existe=User::where('mode',1)->where('email',$request->email)->where('id','<>',Auth::user()->id)->first();
        if (is_object($utilisateur_existe)) {
            throw ValidationException::withMessages([
                'email' => "Adresse email est déjà utilisée",
            ]);
        }

        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();

        // get the current time
        $current = Carbon::now();
        // add 10 minutes to the current time
        $expires_at = $current->addMinutes(2);

        $codeGenere=$this->genererCodeNumerique(6);

        DB::beginTransaction();
        try {

            $code_activation=Code_activation::create([
                'libelle'=>$codeGenere,
                'code'=>$codeGenere,
                'modifie_le'=>now(),
                'cree_le'=>now(),
                'date_expiration'=>$expires_at,
                'cree_par'=>Auth::user()->nom." ".Auth::user()->prenoms,
                'modifie_par'=>Auth::user()->nom." ".Auth::user()->prenoms,
                'mode'=>1,
            ]);
            
            DB::commit();

        } catch (\Exception $e) {
            DB::rollback();
        }

        $data['candidat_nom_famille'] = Auth::user()->nom." ".Auth::user()->prenoms;
        $data['apprenant_email'] =  $request->email;
        $data['code_activation'] = $codeGenere;
        $mail_header = array("data" => $data);

        try {
            //$this->send_code_modificationemail_mail($mail_header," RECRUTEMENT MESRS ".$concoursrecemmentlance->anneeconcours." - MODIFICATION EMAIL ",$request->email);
        } catch (\Exception $e) {
        }

        return Inertia::render('Profile/ConfirmerAdresseemail', [
            'currentPage'=>"",
            'utilisateurConnecte'=>$user?new UserResource($user):null,
            'informationsUser'=>$user?new UserResource($user):null,
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
            'nouvelleadresseemail'=>$request->email,
            'mustVerifyEmail' => $request->user() instanceof MustVerifyEmail,
            'status' => session('status'),
        ]);
    }

    public function verifiercode(Request $request){
        
        $code_activation=Code_activation::where('mode',1)->where('code',$request->codeverification)->first();
        if (now()->greaterThan($code_activation->date_expiration) ) {
            throw ValidationException::withMessages([
                'codeverification' => "Le code est erroné.",
            ]);
        }
        if ($request->email) {
            $user=Auth::user();
            $user->update([
                'email'=>$request->email,
                'modifie_le'=>now(),
            ]);
        }
        $lien="";
        if (Auth::user()->role->code=="CANDIDAT") {
            $lien="candidat";
        }else if(Auth::user()->role->code=="CONTROLEUR"){
            $lien="controleur";
        }else if(Auth::user()->role->code=="ADMINISTRATEUR"){
            $lien="administrateur";
        }else if(Auth::user()->role->code=="SUPERADMINISTRATEUR"){
            $lien="administrateur";
        }
        $message="Modification d'adresse email effectuée avec succès.";
        return Redirect::route('espace.'.$lien.'.voirprofil')->with("message_modification_email",$message);
    }

    /**
     * Display the user's profile form.
     */
    public function edit(Request $request): Response
    {
        return Inertia::render('Profile/Edit', [
            'mustVerifyEmail' => $request->user() instanceof MustVerifyEmail,
            'status' => session('status'),
        ]);
    }

    /**
     * Update the user's profile information.
     */
    public function update(ProfileUpdateRequest $request): RedirectResponse
    {
        $request->user()->fill($request->validated());

        if ($request->user()->isDirty('email')) {
            $request->user()->email_verified_at = null;
        }

        $request->user()->save();

        return Redirect::route('profile.edit');
    }

    /**
     * Delete the user's account.
     */
    public function destroy(Request $request): RedirectResponse
    {
        $request->validate([
            'password' => ['required', 'current_password'],
        ]);

        $user = $request->user();

        Auth::logout();

        $user->delete();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return Redirect::to('/');
    }
}
