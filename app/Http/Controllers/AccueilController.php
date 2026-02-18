<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Naturepieceidentite; 
use App\Models\Situationmatrimoniale;
use App\Models\Typerecrutement;
use App\Http\Resources\DisciplineResource;
use App\Http\Resources\TypeconcoursResource;
use App\Http\Resources\CandidatResource;
use App\Http\Resources\UserResource;
use App\Http\Resources\PostulationResource;
use App\Http\Resources\PaysuemoaResource;
use App\Http\Resources\ConcourslanceResource;
use App\Http\Services\GenerationmatriculeService;
use App\Models\Emploi;
use App\Models\Grade;
use App\Models\Handicap;
use App\Models\Candidatsessionprecedente;
use App\Models\Typeconcours;
use App\Models\Domainereesao;
use App\Models\Discipline;
use App\Models\Specialite;
use App\Models\Candidat;
use App\Models\Concourslance;
use App\Models\Pays;
use App\Models\Paysuemoa;
use App\Models\Nationalite;
use App\Models\Moyenpaiement;
use App\Models\Informationpaiement;
use App\Models\Inscription;
use App\Models\Postulation;
use App\Models\Typediplome;
use App\Models\Procedure_inscription;
use App\Models\Assistant_type_concours;

use App\Models\Assistant_condition_candidature;
use App\Models\Assistant_piece_fournir;

use App\Models\Attache_recherche_condition_candidature;
use App\Models\Attache_recherche_piece_fournir;

use App\Models\Assistant_chef_clinique_condition_candidature;
use App\Models\Assistant_chef_clinique_piece_fournir;

use App\Models\Communique_periode_entretien;
use App\Models\Liste_ue_fondamentale_assistant;
use App\Models\Liste_ue_fondamentale_attaches_recherche;
use App\Models\Liste_ue_fondamentale_assistants_chef_clinique;
use App\Models\Autre_document1;
use App\Models\Autre_document2;
use App\Models\Guide_notation_entretien1;
use App\Models\Guide_notation_entretien2;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Session;
use Illuminate\Validation\ValidationException;
use Carbon\Carbon;
use DB;

class AccueilController extends Controller
{

    // Le constructeur de la classe
    public function __construct()
    {
        // Code à exécuter lors de l'instanciation de la classe
        
    }
    
    public function index(Request $request)
    {
        return Redirect::route('recrutement');
    }

    public function voirpageemail(Request $request){
        $data['candidat_nom_famille'] = $request->nom." ".$request->prenoms;
        $data['apprenant_email'] =  $request->email;
        $data['code_activation'] = $codeGenere;
        $mail_header = array("data" => $data);
        return view('verificationEmailinscription')->compact('');
    }

    public function recruter(Request $request){
        $user=Auth::user();
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
        
        $periode_inscription_concours=false;
        if (now()->greaterThan($concoursrecemmentlance->date_debut_inscription) && $concoursrecemmentlance->date_fin_inscription->greaterThan(now()) ) {
            $periode_inscription_concours=true;
        }
        
        return Inertia::render("Recrutement/Index", [
            'currentpage'=>"accueil",
            'utilisateurConnecte'=>$user?new UserResource($user):null,
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
            'periode_inscription_concours'=>$periode_inscription_concours
        ]);
    }

    public function getInfosimportantes(){
        $user=Auth::user();
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
        $periode_inscription_concours=false;
        if (now()->greaterThan($concoursrecemmentlance->date_debut_inscription) && $concoursrecemmentlance->date_fin_inscription->greaterThan(now()) ) {
            $periode_inscription_concours=true;
        }
        return Inertia::render("Recrutement/Infosimportantes", [
            'currentpage'=>"accueil",
            'utilisateurConnecte'=>$user?new UserResource($user):null,
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
            'periode_inscription_concours'=>$periode_inscription_concours
        ]);
    }

    public function getdocumentconcours(Request $request){
        $path_fichier=null;
        if ($request->url_fichier) {
            $communique_periode_entretien=Communique_periode_entretien::where('mode',1)->where('url',$request->url_fichier)->first();
            if (is_object($communique_periode_entretien)) {
                $path_fichier=$communique_periode_entretien->path;
            }
            $procedure_inscription=Procedure_inscription::where('mode',1)->where('url',$request->url_fichier)->first();
            if (is_object($procedure_inscription)) {
                $path_fichier=$procedure_inscription->path;
            }
            $assistant_type_concours_condition_candidature=Assistant_condition_candidature::where('mode',1)->where('url',$request->url_fichier)->first();
            if (is_object($assistant_type_concours_condition_candidature)) {
                $path_fichier=$assistant_type_concours_condition_candidature->path;
            }
            $assistant_type_concours_piece_fournir=Assistant_piece_fournir::where('mode',1)->where('url',$request->url_fichier)->first();
            if (is_object($assistant_type_concours_piece_fournir)) {
                $path_fichier=$assistant_type_concours_piece_fournir->path;
            }
            $attache_recherche_type_concours_condition_candidature=Attache_recherche_condition_candidature::where('mode',1)->where('url',$request->url_fichier)->first();
            if (is_object($attache_recherche_type_concours_condition_candidature)) {
                $path_fichier= $attache_recherche_type_concours_condition_candidature->path;
            }
            $attache_recherche_type_concours_piece_fournir=Attache_recherche_piece_fournir::where('mode',1)->where('url',$request->url_fichier)->first();
            if (is_object($attache_recherche_type_concours_piece_fournir)) {
                $path_fichier= $attache_recherche_type_concours_piece_fournir->path;
            }

            $assistant_chef_clinique_type_concours_condition_candidature=Assistant_chef_clinique_condition_candidature::where('mode',1)->where('url',$request->url_fichier)->first();
            if (is_object($assistant_chef_clinique_type_concours_condition_candidature)) {
                $path_fichier= $assistant_chef_clinique_type_concours_condition_candidature->path;
            }
            $assistant_chef_clinique_type_concours_type_concours_piece_fournir=Assistant_chef_clinique_piece_fournir::where('mode',1)->where('url',$request->url_fichier)->first();
            if (is_object($assistant_chef_clinique_type_concours_type_concours_piece_fournir)) {
                $path_fichier= $assistant_chef_clinique_type_concours_type_concours_piece_fournir->path;
            }
            $communique_periode_entretien=Communique_periode_entretien::where('mode',1)->where('url',$request->url_fichier)->first();
            if (is_object($communique_periode_entretien)) {
                $path_fichier= $communique_periode_entretien->path;
            }
            $liste_ue_fondamentale_assistant=Liste_ue_fondamentale_assistant::where('mode',1)->where('url',$request->url_fichier)->first();
            if (is_object($liste_ue_fondamentale_assistant)) {
                $path_fichier= $liste_ue_fondamentale_assistant->path;
            }
            $liste_ue_fondamentale_attaches_recherche=Liste_ue_fondamentale_attaches_recherche::where('mode',1)->where('url',$request->url_fichier)->first();
            if (is_object($liste_ue_fondamentale_attaches_recherche)) {
                $path_fichier= $liste_ue_fondamentale_attaches_recherche->path;
            }
            $liste_ue_fondamentale_assistants_chef_clinique=Liste_ue_fondamentale_assistants_chef_clinique::where('mode',1)->where('url',$request->url_fichier)->first();
            if (is_object($liste_ue_fondamentale_assistants_chef_clinique)) {
                $path_fichier= $liste_ue_fondamentale_assistants_chef_clinique->path;
            }

            $guide_notation_entretien1=Guide_notation_entretien1::where('mode',1)->where('url',$request->url_fichier)->first();
            if (is_object($guide_notation_entretien1)) {
                $path_fichier= $guide_notation_entretien1->path;
            }
            $guide_notation_entretien2=Guide_notation_entretien2::where('mode',1)->where('url',$request->url_fichier)->first();
            if (is_object($guide_notation_entretien2)) {
                $path_fichier= $guide_notation_entretien2->path;
            }
            $autre_document1=Autre_document1::where('mode',1)->where('url',$request->url_fichier)->first();
            if (is_object($autre_document1)) {
                $path_fichier= $autre_document1->path;
            }
            $autre_document2=Autre_document2::where('mode',1)->where('url',$request->url_fichier)->first();
            if (is_object($autre_document2)) {
                $path_fichier= $autre_document2->path;
            }
            return Inertia::render('Recrutement/Espaceadministrateur/Apercufichier', [
                'lienpath'=>$path_fichier,
            ]);
        }
        if( !$request->url_fichier || ! $path_fichier ){
            return Inertia::render('PageError');
        }

    }

    public function connexionrecrutement(Request $request){
        
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
        $periode_inscription_concours=false;
        if (now()->greaterThan($concoursrecemmentlance->date_debut_inscription) && $concoursrecemmentlance->date_fin_inscription->greaterThan(now()) ) {
            $periode_inscription_concours=true;
        }

        return Inertia::render("Recrutement/Connexion", [
            'status' => session('status'),
            'currentpage'=>"recrutementconnexion",
            'periode_inscription_concours'=>$periode_inscription_concours,
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null
        ]);
    }

    public function inscriptionrecrutement(Request $request){
       
        $naturepieceidentites=Naturepieceidentite::where('mode',1)->get();
        $situationmatrimoniales=Situationmatrimoniale::where('mode',1)->get();
        $typerecrutements=Typerecrutement::where('mode',1)->get();
        $emplois=Emploi::where('mode',1)->get();
        $handicaps=Handicap::where('mode',1)->get();
        $candidatsessionprecedentes=Candidatsessionprecedente::where('mode',1)->get();
        $typeconcours=Typeconcours::where('mode',1)->get();
        $domainereesaos=Domainereesao::where('mode',1)->get();
        $disciplines=Discipline::where('mode',1)->get();
        $specialites=Specialite::where('mode',1)->get();
        $typediplomes=Typediplome::where('mode',1)->get();
        $grades=Grade::where('mode',1)->get();
        $pays=Pays::where('mode',1)->orderBy('libelle', 'asc')->get();
        $nationalites=Nationalite::where('mode',1)->orderBy('libelle', 'asc')->get();
        $user=Auth::user();
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
       
        if (Session::get("codeinscription")) {
            Session::forget('codeinscription');
        }
        if (Session::get("emailinscription")) {
            Session::forget('emailinscription');
        }
        if (Session::get("codecandidat")) {
            Session::forget('codecandidat');
        }

        $periode_inscription_concours=false;
        if (now()->greaterThan($concoursrecemmentlance->date_debut_inscription) && $concoursrecemmentlance->date_fin_inscription->greaterThan(now()) ) {
            $periode_inscription_concours=true;
        }

        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
     
        return Inertia::render("Recrutement/Inscriptionaurecrutement", [
            'currentpage'=>"recrutementconnexion",
            'naturepieceidentites'=>$naturepieceidentites,
            'situationmatrimoniales'=>$situationmatrimoniales,
            'typerecrutements'=> $typerecrutements,
            'handicaps'=>$handicaps,
            'emplois'=> $emplois,
            'pays'=> $pays,
            'grades'=> $grades,
            'nationalites'=> $nationalites,
            'candidatsessionprecedentes'=>$candidatsessionprecedentes,
            'typediplomes'=> $typediplomes,
            'periode_inscription_concours'=>$periode_inscription_concours,
            'utilisateurConnecte'=>$user?new UserResource($user):$user,
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
            'typeconcours'=>TypeconcoursResource::collection($typeconcours)->collection->toArray(),
        ]);
    }

    public function inscrirerecrutement(Request $request){
       
        $utilisateur_existe=User::where('email',$request->email)->first();
        if ($utilisateur_existe) {
            throw ValidationException::withMessages([
                'email' => "Adresse email est déjà utilisée",
            ]);
        }
        
        $request->validate([
            'nom' => 'required|string|max:255',
            'prenoms' => 'required|string|max:255',
            'email' => 'required|string|max:255',
            'sexe' => 'required|string|max:255',
            'paysresidence' => 'required|string|max:255',
            'lieuresidence' => 'required|string|max:255',
            'datenaissance' => 'required|string|max:255',
            'lieunaissance' => 'required|string|max:255',
            'nationalite' => 'required|string|max:255',
            'naturepieceidentite' => 'required|string|max:255',
            'numeropiece' => 'required|string|max:255',
            'situationmatrimoniale' => 'required|string|max:255',
            'typerecrutement' => 'required|string|max:255',
            'paysobtentiondiplome' => 'required|string|max:255',
            'typediplome' => 'required|string|max:255',
            'dateobtentiondiplome' => 'required|string|max:255',
            'themesoutenance' => 'required|string|max:255',
            'ecoledelivrediplome' => 'required|string|max:255',
            'nombrepublication' => 'required|string|max:255',
            'affirmationhandicap' => 'required|string|max:255',
            //'affirmationpostulationprecedente' => 'required|string|max:255',
            'password' => 'required|string|max:255',
            'confirmpassword'=>'required|string|max:255',
        ]);
       
        // get the current time
        $current = Carbon::now();
        // add 10 minutes to the current time
        $expires_at = $current->addMinutes(2);

        $codeGenere=$this->genererCodeNumerique(6);
        $codecandidat=$this->genererCodeAlphanumerique(12);
        
        DB::beginTransaction();
        try {

            $candidat = Candidat::create([
                'nom' => $request->nom,
                'prenoms' => $request->prenoms,
                'email' => $request->email,
                'sexe' => $request->sexe,
                'code'=> $codecandidat,
                'paysresidence_id' => $request->paysresidence,
                'lieuresidence' => $request->lieuresidence,
                'datenaissance' => $request->datenaissance,
                'lieunaissance' => $request->lieunaissance,
                'nationalite_id' => $request->nationalite,
                'naturepieceidentite' => $request->naturepieceidentite,
                'numeropiece' => $request->numeropiece,
                'telephone' => $request->telephone,
                'emploi_id' => $request->emploi,
                'datenominationemploiactuel' => $request->datenomination,
                'numeroinscriptionsessionprecedente'=>$request->numeroinscriptionsessionprecedente,
                'matricule' => $request->matricule,
                'ministereinstitutiondorigine' => $request->ministereinstitutiondorigine,
                'paysobtentiondiplome' => $request->paysobtentiondiplome,
                'diplome' => $request->diplome,
                'grade_id' => $request->grade,
                'dateobtentiondiplome' => $request->dateobtentiondiplome,
                'themesoutenance' => $request->themesoutenance,
                'ecoledelivrediplome' => $request->ecoledelivrediplome,
                'nombrepublication' => $request->nombrepublication,
                'affirmationhandicap' => $request->affirmationhandicap,
                'affirmationcandidaturevalidee'=>$request->affirmationcandidaturevalidee,
                'affirmationpostulation' => $request->affirmationpostulationprecedente,
                'password' => Hash::make($request->password),
                'confirmpassword'=> $request->confirmpassword,
                'etapeinscription'=> 'preinscrit',
                'code_activation'=>$codeGenere,
                'expires_at'=>$expires_at,
                'cree_le'=>now(),
                "modifie_le"=>now(),
                "cree_par"=>null,
                "modifie_par"=>null,
                'role_id'=> null,
                'statut'=>1,
                'codestatut'=>"PREINSCRIPTION",
                'naturepieceidentite_id'=> $request->naturepieceidentite,
                'situationmatrimoniale_id'=> $request->situationmatrimoniale,
                'typerecrutement_id'=> $request->typerecrutement,
                'emploi_id'=> $request->emploi,
                'paysobtentiondiplome_id'=> $request->paysobtentiondiplome,
                'handicap_id' => $request->handicap,
                'typeconcours_id'=> $request->typeconcours,
                'domainereesao_id'=> $request->domainereesao,
                'discipline_id'=> $request->discipline,
                'specialite_id'=> $request->specialite,
                'session_id'=> $request->session,
                'typediplome_id'=> $request->typediplome,
                'mode'=>1,
            ]);

            event(new Registered($candidat));

            Session::put("codeinscription",$codeGenere);
            Session::put("emailinscription",$request->email);
            Session::put("codecandidat", $codecandidat);

            DB::commit();

        } catch (\Exception $e) {
            DB::rollback();
            return Redirect::route('recrutement.inscription');
        }

        try {

            $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
        
            $data['candidat_nom_famille'] = $request->nom." ".$request->prenoms;
            $data['apprenant_email'] =  $request->email;
            $data['code_activation'] = $codeGenere;
            $mail_header = array("data" => $data);

            $this->send_code_confirmation_inscription_mail($mail_header," RECRUTEMENT MESRS ".$concoursrecemmentlance->anneeconcours." - CONFIRMATION EMAIL ",$request->email);
        
        } catch (\Exception $e) {
          
        }


        return Redirect::route('rerutement.informationscandidat');
        
    }

    public function confirmer(Request $request)
    {

        if(Session::get("codeinscription") && Session::get("emailinscription")){
          
            $candidat=Candidat::where('mode',1)->where('code', Session::get("codecandidat"))->first();
            $informationpaiement=Informationpaiement::where('mode',1)->first();
           
            $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
            $periode_inscription_concours=false;
            if (now()->greaterThan($concoursrecemmentlance->date_debut_inscription) && $concoursrecemmentlance->date_fin_inscription->greaterThan(now()) ) {
                $periode_inscription_concours=true;
            }

            $user=Auth::user();

            return Inertia::render('Recrutement/Confirmationinscription', [
                'codeinscription' => Session::get("codeinscription"),
                'emailinscription' => Session::get("emailinscription"),
                'candidat'=>$candidat?new CandidatResource($candidat):null,
                'informationpaiement'=>$informationpaiement,
                'currentpage'=>"confirmationinscription",
                'periode_inscription_concours'=>$periode_inscription_concours,
                'errorcode' => $request->session()->get("errorcode"),
                'utilisateurConnecte'=>$user?new UserResource($user):null,
                "resultatverificationcode"=>$request->session()->get('resultatverificationcode'),
                'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null
            ]);
        }
        
        return Redirect::route('recrutement.inscription');

    }

    public function validercode(Request $request)
    {
        
        if (Session::get("codeinscription") && Session::get("emailinscription")) {
            
            $resultatverificationcode="";
            $candidat=Candidat::where('mode',1)->where('code',$request->codecandidat)->where('code_activation',$request->codevalidation)->first();
            
            if($candidat){
                
                $candidat_avec_expiration=Candidat::where('mode',1)->where('code',$request->codecandidat)->where('code_activation',$request->codevalidation)->where('expires_at','>=',now())->first();
              
                if($candidat_avec_expiration){
                   
                    $candidat_update=$candidat_avec_expiration->update([
                        'etapeinscription'=>"codevalide",
                        "modifie_le"=>now(),
                        "modifie_par"=>null,
                    ]);
                    Session::put("codeconfirmationvalide",$this->genererCodeAleatoire(12));
                   
                    //$code_url_genere="payment_".$this->genererCodeUrlgenere(12);
                    return to_route('charger.paymentconcours.index');
      
                }else{
                    
                    $resultatverificationcode="codeexpire";
                    $codeGenere=$this->genererCodeNumerique(6);

                    // get the current time
                    $current = Carbon::now();
                    // add 10 minutes to the current time
                    $expires_at = $current->addMinutes(10);

                    DB::beginTransaction();
                    try {
                        Session::put("codeinscription",$codeGenere);
                        $candidat->update([
                            'code_activation'=>$codeGenere,
                            'expires_at'=>$expires_at,
                            'cree_le'=>now(),
                            "modifie_le"=>now(),
                            "cree_par"=>null,
                            "modifie_par"=>null,
                        ]);

                        DB::commit();

                    } catch (\Exception $e) {
                        DB::rollback();
                       
                    }

                    $data['candidat_nom_famille'] = $request->nom." ".$request->prenoms;
                    $data['apprenant_email'] =  $request->email;
                    $data['code_activation'] = $codeGenere;
                    $mail_header = array("data" => $data);
                    //$this->send_code_confirmation_inscription_mail($mail_header," RECRUTEMENT MESRS 2025 - CONFIRMATION EMAIL ",$request->email);
            
                }
            }else{
               
                $resultatverificationcode="codeerrone";
            }
           
            return Redirect::route('rerutement.informationscandidat')->with("resultatverificationcode", $resultatverificationcode );

        }else{    
            
            return Redirect::route('recrutement.inscription');
        }

    }

    public function chargerpaiementconcours(Request $request){
       
        $candidat=Candidat::where('mode',1)->where('code', Session::get("codecandidat"))->where('code_activation',Session::get("codeinscription"))->first();
      
        return Inertia::render('Recrutement/PaiementConcourschargement', [
            'codeinscription' => Session::get("codeinscription"),
            'emailinscription' => Session::get("emailinscription"),
            'candidat'=>new CandidatResource($candidat),
            'currentpage'=>"chargementpaiementconcours",
        ]);

    }

    public function voirpaiementconcours(Request $request){
        
        if($request->country && $request->phone){
            
            $candidat=Candidat::where('mode',1)->where('code', Session::get("codecandidat"))->where('code_activation',Session::get("codeinscription"))->first();

            if (!is_object($candidat)) {
                return Redirect::route('recrutement.inscription');
            }
            if($request->country!=$candidat->paysresidence->code || $request->phone!=$candidat->telephone){
                return Inertia::render('PageError');
            }
            $paysuemoas=Paysuemoa::where('mode',1)->get();
            $moyenpaiements=Moyenpaiement::where('mode',1)->get();
            $informationpaiement=Informationpaiement::where('mode',1)->first();
           
            return Inertia::render('Recrutement/PaiementConcours', [
                'codeinscription' => Session::get("codeinscription"),
                'emailinscription' => Session::get("emailinscription"),
                'codeinscription' => "inscription",
                'candidat'=>new CandidatResource($candidat),
                'informationpaiement'=>$informationpaiement,
                'paysuemoas'=>PaysuemoaResource::collection($paysuemoas)->collection->toArray(),
                'currentpage'=>"chargementpaiementconcours",
                'moyenpaiements'=>$moyenpaiements
            ]);
        }else{
            return Inertia::render('PageError');
        }
    }


    public function payerconcours(Request $request){
      
        $candidat=Candidat::where('mode',1)->where('code',$request->codecandidat)->first();
       
        $inscription=Inscription::create([
            'telephone_paiement'=>$request->telephone_paiement,
            'code'=>$this->genererCodeAleatoire(12),
            'codecandidat'=>$request->codecandidat,
            'montantpaye'=>$request->montantpaye,
            'cree_par'=>$candidat->id,
            'cree_le'=>now(),
            'modifie_par'=>$candidat->id,
            'modifie_le'=>now(),
            'mode'=>1,
            'is_active'=>0,
            'payspaiement_id'=>$request->pays_paiement,
            'moyenpaiement_id'=>$request->moyen_paiement,
        ]);

        $postulation=Postulation::create([
            'code'=>$this->genererCodeAleatoire(12),
            'ordre'=>1,
            'cree_par'=>$candidat->nom." ".$candidat->prenoms,
            'cree_le'=>now(),
            'modifie_par'=>$candidat->nom." ".$candidat->prenoms,
            'modifie_le'=>now(),
            'mode'=>1,
            'typeconcours_id'=> $candidat->typeconcours?$candidat->typeconcours->id:null,
            'domainereesao_id'=> $candidat->domainereesao?$candidat->domainereesao->id:null,
            'discipline_id'=> $candidat->discipline?$candidat->discipline->id:null,
            'specialite_id'=> $candidat->specialite?$candidat->specialite->id:null,
            'session_id'=> $candidat->session?$candidat->session->id:null,
            'inscription_id'=>$inscription->id,
            'telephone_paiement' => $request->telephone_paiement,
            'payspaiement_id' => $request->pays_paiement,
            'moyenpaiement_id' => $request->moyen_paiement,
            'montantpaye' => $request->montantpaye,
            'etatpaiement' => 1,
            'statutcandidature_id' => 1,
        ]);

        $userData=[
            'nom' => $candidat->nom,
            'prenoms' => $candidat->prenoms,
            'email' => $candidat->email,
            'sexe' => $candidat->sexe,
            'code'=> $candidat->code,
            'matricule'=> $candidat->matricule,
            'paysresidence_id' => $candidat->paysresidence?$candidat->paysresidence->id:null,
            'lieuresidence' => $candidat->lieuresidence,
            'datenaissance' => $candidat->datenaissance,
            'lieunaissance' => $candidat->lieunaissance,
            'nationalite_id' => $candidat->nationalite?$candidat->nationalite->id:"",
            'naturepieceidentite' => $candidat->naturepieceidentite?$candidat->naturepieceidentite->id:null,
            'numeropiece' => $candidat->numeropiece,
            'telephone' => $candidat->telephone,
            'numeroinscriptionsessionprecedente'=>$candidat->numeroinscriptionsessionprecedente,
            'ministereinstitutiondorigine' => $candidat->ministereinstitutiondorigine,
            'paysobtentiondiplome' => $candidat->paysobtentiondiplome?$candidat->paysobtentiondiplome->id:null,
            'dateobtentiondiplome' => $candidat->dateobtentiondiplome?$candidat->dateobtentiondiplome:null,
            'datenominationemploiactuel'=>$candidat->datenominationemploiactuel,
            'themesoutenance' => $candidat->themesoutenance,
            'ecoledelivrediplome' => $candidat->ecoledelivrediplome,
            'nombrepublication' => $candidat->nombrepublication,
            'affirmationhandicap' => $candidat->affirmationhandicap,
            'affirmationcandidaturevalidee'=>$candidat->affirmationcandidaturevalidee,
            'affirmationpostulation' => $candidat->affirmationpostulation,
            'password' => $candidat->password,
            'etapeinscription'=> 'preinscrit',
            'code_activation'=>$candidat->code_activation,
            'codestatut'=>"PREINSCRIPTION",
            'naturepieceidentite_id'=> $candidat->naturepieceidentite?$candidat->naturepieceidentite->id:null,
            'situationmatrimoniale_id'=> $candidat->situationmatrimoniale?$candidat->situationmatrimoniale->id:null,
            'typerecrutement_id'=> $candidat->typerecrutement?$candidat->typerecrutement->id:null,
            'emploi_id'=> $candidat->emploi?$candidat->emploi->id:null,
            'paysobtentiondiplome_id'=> $candidat->paysobtentiondiplome?$candidat->paysobtentiondiplome->id:null,
            'handicap_id' => $candidat->handicap?$candidat->handicap->id:null,
            'typeconcours_id'=> $candidat->typeconcours?$candidat->typeconcours->id:null,
            'domainereesao_id'=> $candidat->domainereesao?$candidat->domainereesao->id:null,
            'discipline_id'=> $candidat->discipline?$candidat->discipline->id:null,
            'specialite_id'=> $candidat->specialite?$candidat->specialite->id:null,
            'session_id'=> $candidat->session?$candidat->session->id:null,
            'typediplome_id'=> $candidat->typediplome?$candidat->typediplome->id:null,
            'diplome_id' => $candidat->typediplome?$candidat->typediplome->id:null,
            'grade_id' => $candidat->grade?$candidat->grade->id:null,
            'inscription_id'=>$inscription->id,
            'candidat_id'=>$candidat->id,

        ];
      
        $user_enregistre=GenerationmatriculeService::getInstance($userData);
       
        $coderesultat="";
        if($user_enregistre){
            $coderesultat="SUCCES";
        }else{
            $coderesultat="ECHEC";
        }

        Session::forget("codeinscription");
        Session::forget("emailinscription");
        Session::put("codepostulation",$postulation->code);                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            
        Session::put("coderesultat",$coderesultat);
        return to_route('resultat.paiementconcours' );
       
    }

    public function VoirResultatpaiementconcours(Request $request){
        
        $utilisateur=null;
        $postulation=null;
        $codeaction=null;
        if(Session::get("coderesultat")){
            if (Session::get('inscriptionnouvellepostulation')) {
                $utilisateur=Auth::user(); 
                $postulation=Postulation::where('code',Session::get('codepostulation'))->first();
                $codeaction="nouvellepostulation";
            }else{
                $utilisateur=User::where('code',Session::get("codecandidat"))->first();
                $postulation=Postulation::where('code',Session::get('codepostulation'))->first();
                $codeaction="inscriptionpostulation";
            }
            return Inertia::render('Recrutement/ResultatPaiementconcours', [
                'utilisateur'=>$utilisateur?new UserResource($utilisateur):null,
                'postulation'=>$postulation?new PostulationResource($postulation):null,
                'currentpage'=>"resultatpaiementconcours",
                'coderesultat'=>Session::get("coderesultat"),
                'codeaction'=>$codeaction,
            ]);
        }
       
        return Redirect::route('recrutement.inscription');

    }

}
