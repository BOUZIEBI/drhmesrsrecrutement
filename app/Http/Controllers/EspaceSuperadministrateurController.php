<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Http\Requests\ProfileUpdateRequest;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use App\Http\Resources\UserResource;
use App\Http\Resources\SessionrecrutementResource;
use App\Http\Resources\ConcourslanceResource;
use App\Http\Resources\TypeconcoursResource;
use App\Http\Resources\DomainereesaoResource;
use App\Http\Resources\DisciplineResource;
use App\Http\Services\GenerationmatriculeService;
use App\Models\Sessionrecrutement;
use App\Models\Demandemanuscritecandidature;
use App\Models\Extraitactenaissance;
use App\Models\Certificatnationalite;
use App\Models\Typeconcours;
use App\Models\Assistant_chef_clinique_piece_fournir;
use App\Models\Assistant_chef_clinique_condition_candidature;
use App\Models\Assistant_condition_candidature;
use App\Models\Assistant_piece_fournir;
use App\Models\Attache_recherche_condition_candidature;
use App\Models\Attache_recherche_piece_fournir;
use App\Http\Services\Constants;
use Illuminate\Support\Facades\Storage;
use App\Models\Photocandidat;
use App\Models\Acteindividualite;
use App\Models\Casierjudiciaire;
use App\Models\Cartecmu;
use App\Models\Photocopielegalisebac;
use App\Models\Postulation;
use App\Models\Curriculumvitae;
use App\Models\Certificatdenonbegaiement;
use App\Models\Photocopielegalisediplome_post_bac;
use App\Models\Attestationequivalence_diplome_obtenu_etranger;
use App\Models\Attestation_homogation_diplome_obtenu_etablissementprive;
use App\Models\Guide_notation_entretien1;
use App\Models\Guide_notation_entretien2;
use App\Models\Photocopie_cni;
use App\Models\Copie_chaque_publication_scientifique;
use App\Models\Extrait_acte_mariage;
use App\Models\Exemplaire_these;
use App\Models\Resume_en_francais;
use App\Models\Titre_travaux;
use App\Models\Typesession;
use App\Models\Domainereesao;
use App\Models\Discipline;
use App\Models\Specialite;
use App\Models\Typediplome;
use App\Models\Procedure_inscription;
use App\Models\Assistant_type_concours;
use App\Models\Attache_recherche_type_concours;
use App\Models\Assistant_chef_clinique_type_concours;
use App\Models\Concourslance;
use App\Models\Communique_periode_entretien;
use App\Models\Liste_ue_fondamentale_assistant;
use App\Models\Liste_ue_fondamentale_attaches_recherche;
use App\Models\Liste_ue_fondamentale_assistants_chef_clinique;
use App\Models\Autre_document1;
use App\Models\Autre_document2;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Hash;
use Illuminate\Auth\Events\Registered;
use App\Enums\ConcoursInfos;
use App\Models\User;
use App\Models\Role;
use Inertia\Inertia;
use Inertia\Response;
use PDF;
use Image;
use DB;

class EspaceSuperadministrateurController extends Controller
{
    
    // Le constructeur de la classe
    public function __construct()
    {
        // Code à exécuter lors de l'instanciation de la classe

    }

    public function listeutilisateur(Request $request): Response
    {
      
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $candidatsinscrits=User::where('mode',1)->where('role_id','!=',1)->get();
        $periodeactuelle=now();

        return Inertia::render('Recrutement/Espaceadministrateur/EspaceadministrateurListeutilisateur', [
            'currentPage'=>"UTILISATEURS",
            'utilisateurConnecte'=>new UserResource($user),
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'candidatsinscrits'=>UserResource::collection($candidatsinscrits)->collection->toArray(),
            'resultat_enregistrement_utilisateur_systeme'=>$request->session()->get("resultat_enregistrement_utilisateur_systeme"),
            'resultat_suppression_utilisateur_systeme'=>$request->session()->get("resultat_suppression_utilisateur_systeme"),
            'periode'=>$periodeactuelle
        ]);


    }

    public function ajouterutilisateur(Request $request){
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $typesessions=Typesession::where('mode',1)->get();
        $roles=Role::where('mode',1)->where('code','!=','CANDIDAT')->get();
        return Inertia::render('Recrutement/Espaceadministrateur/EspaceadministrateurAjoututilisateur', [
            'currentPage'=>"UTILISATEURS",
            'utilisateurConnecte'=>new UserResource($user),
            'typesessions'=>$typesessions,
            'roles'=>$roles,
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement)
        ]);
    }

    public function modifierutilisateur(Request $request){
        
        $utilisateur=User::where('mode',1)->where('code',$request->code)->first();
        if(!is_object($utilisateur)){
            return Inertia::render('PageError');
        }
       
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $typesessions=Typesession::where('mode',1)->get();
        $roles=Role::where('mode',1)->where('code','!=','CANDIDAT')->get();
        return Inertia::render('Recrutement/Espaceadministrateur/EspaceadministrateurModificationutilisateur', [
            'currentPage'=>"UTILISATEURS",
            'utilisateurConnecte'=>new UserResource($user),
            'utilisateurModification'=>$utilisateur?new UserResource($utilisateur):null,
            'typesessions'=>$typesessions,
            'roles'=>$roles,
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'resultat_modification_utilisateur_systeme'=>$request->session()->get("resultat_modification_utilisateur_systeme"),
        ]);

    }

    public function voirutilisateur(Request $request){
        $utilisateur=User::where('mode',1)->where('code',$request->code)->first();
        if(!is_object($utilisateur)){
            return Inertia::render('PageError');
        }
       
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $typesessions=Typesession::where('mode',1)->get();
        $roles=Role::where('mode',1)->where('code','!=','CANDIDAT')->get();
        return Inertia::render('Recrutement/Espaceadministrateur/EspaceadministrateurVoirutilisateur', [
            'currentPage'=>"UTILISATEURS",
            'utilisateurConnecte'=>new UserResource($user),
            'utilisateurModification'=>$utilisateur?new UserResource($utilisateur):null,
            'typesessions'=>$typesessions,
            'roles'=>$roles,
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'resultat_modification_utilisateur_systeme'=>$request->session()->get("resultat_modification_utilisateur_systeme"),
        ]);

    }

    public function supprimerutilisateur(Request $request){

        $request->validate([
            'idUtilisateur' => 'required|string|max:255',
        ]);
        
        $utilisateur_asupprimer=User::where('mode',1)->where('id',$request->idUtilisateur)->first();
        DB::beginTransaction();
        try {

            if (is_object($utilisateur_asupprimer)) {
                $utilisateur_asupprimer->delete();
            }
           
            DB::commit();
            $resultat_suppression_utilisateur_systeme="SUCCES";
        } catch (\Exception $e) {
            DB::rollback();
            $resultat_suppression_utilisateur_systeme="ECHEC";
        }

        return Redirect::route("espace.candidat.administrateur.gestionutilisateurs")->with("resultat_suppression_utilisateur_systeme", $resultat_suppression_utilisateur_systeme );

    }

    public function enregistrermodificationutilisateur(Request $request){
        
        $utilisateur_existe=User::where('mode',1)->where('id','!=',$request->id)->where('email',$request->adresse_email)->first();
        if ($utilisateur_existe) {
            throw ValidationException::withMessages([
                'email' => "Adresse email est déjà utilisée",
            ]);
        }
        $request->validate([
            'nom' => 'required|string|max:255',
            'prenoms' => 'required|string|max:255',
        ]);
        
        $utilisateur_modifie=User::where('mode',1)->where('id',$request->id)->first();
        DB::beginTransaction();
        try {

            $utilisateur = $utilisateur_modifie->update([
                'nom' => $request->nom,
                'prenoms' => $request->prenoms,
                'email' => $request->adresse_email,
                'matricule' => $request->matricule,
                'role_id'=> $request->role,
                'modifie_le'=>now(),
                'modifie_par'=>Auth::user()->nom." ".Auth::user()->prenoms,
            ]);
           
            DB::commit();
            $resultat_modification_utilisateur_systeme="SUCCES";
        } catch (\Exception $e) {
            DB::rollback();
            $resultat_modification_utilisateur_systeme="ECHEC";
        }

        return Redirect::route("espace.candidat.administrateur.modifierutilisateur",[$utilisateur_modifie->code])->with("resultat_modification_utilisateur_systeme", $resultat_modification_utilisateur_systeme );

    }

    public function enregistrerutilisateur(Request $request){
       
        $utilisateur_existe=User::where('email',$request->adresse_email)->first();
        if ($utilisateur_existe) {
            throw ValidationException::withMessages([
                'email' => "Adresse email est déjà utilisée",
            ]);
        }
        
        $request->validate([
            'nom' => 'required|string|max:255',
            'prenoms' => 'required|string|max:255',
            'password' => 'required|string|max:255',
        ]);

        $codeutilisateur=$this->genererCodeAlphanumerique(12);

        DB::beginTransaction();
        try {

            $utilisateur = User::create([
                'nom' => $request->nom,
                'prenoms' => $request->prenoms,
                'email' => $request->adresse_email,
                'code'=> $codeutilisateur,
                'matricule' => $request->matricule,
                'password' => Hash::make($request->password),
                'role_id'=> $request->role,
                'statut'=>1,
                'codestatut'=>"UTILISATEURSYSTEME",
                'is_active'=>1,
                'mode'=>1,
                'cree_le'=>now(),
                'cree_par'=>Auth::user()->nom." ".Auth::user()->prenoms
            ]);
            event(new Registered($utilisateur));
           
            DB::commit();
            $resultat_enregistrement_utilisateur_systeme="SUCCES";
        } catch (\Exception $e) {
            DB::rollback();
            $resultat_enregistrement_utilisateur_systeme="ECHEC";
        }

        return Redirect::route("espace.candidat.administrateur.gestionutilisateurs")->with("resultat_enregistrement_utilisateur_systeme", $resultat_enregistrement_utilisateur_systeme );

    }

    public function parametrer(Request $request){
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $disciplines=Discipline::where('mode',1)->get();
        $specialites=Specialite::where('mode',1)->get();
        $concours=Typeconcours::where('mode',1)->get();
        $domainereesaos=Domainereesao::where('mode',1)->get();
        return Inertia::render('Recrutement/Espaceadministrateur/EspaceadministrateurParametre', [
            'currentPage'=>"PARAMETRE",
            'utilisateurConnecte'=>$user?new UserResource($user):null,
            'sessionrecrutement'=>$sessionrecrutement?new SessionrecrutementResource($sessionrecrutement):null,
            'disciplines'=>DisciplineResource::collection($disciplines)->collection->toArray(),
            'specialites'=>$specialites,
            'domainereesaos'=>DomainereesaoResource::collection($domainereesaos)->collection->toArray(),
            'concours'=>TypeconcoursResource::collection($concours)->collection->toArray(),
            'resultat_enregistrement_parametrage_specialite'=>$request->session()->get("resultat_enregistrement_parametrage_specialite")
        ]);
    }

    public function gererconcours(Request $request){
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $typesessions=Typesession::where('mode',1)->get();
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
       
        return Inertia::render('Recrutement/Espaceadministrateur/EspaceadministrateurConcourslance', [
            'currentPage'=>"CONCOURS",
            'utilisateurConnecte'=>new UserResource($user),
            'typesessions'=>$typesessions,
            'concoursrecemmentlance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'resultat_enregistrement_concours_lance'=>$request->session()->get("resultat_enregistrement_concours_lance")
        ]);
    }

    public function enregistrerparametrage_specialite_domainereesao_discipline(Request $request){
        
        $resultat_enregistrement_parametrage_specialite="";
        
        DB::beginTransaction();
        try {

           
            if ($request->enregistrement=="concoursdomainereesao") {
                $concours=Typeconcours::where('mode',1)->where('id',$request->concours)->first();
                
                if ($concours) {

                    //Associer un domaine REESAO au concours
                    for ($i=0; $i <count($request->domainereesaos); $i++) { 
                        if ($concours->domainereeesaosActifs) {
                           
                            $domainereesao_existe=Domainereesao::where('mode',1)->where('typeconcours_id',$concours->id)->where('id',$request->domainereesaos[$i])->first();
                           
                            if(!is_object($domainereesao_existe)){
                                $domainereesao_update=Domainereesao::find($request->domainereesaos[$i]);
                                $domainereesao_update->update([
                                    'typeconcours_id'=>$concours->id,
                                    'modifie_le'=>now(),
                                    'modifie_par'=>Auth::user()->id,
                                ]);
                            }
                        }
                    }
                   
                    //Supprimer un domaine REESAO du concours
                    for ($i=0; $i <count($concours->domainereeesaosActifs); $i++) { 
                      
                        if ($request->domainereesaos) {
                            $trouve=in_array(strval($concours->domainereeesaosActifs[$i]->id),$request->domainereesaos);
                            if(!$trouve){
                                $domainereesao_existe=Domainereesao::find($concours->domainereeesaosActifs[$i]->id);
                                $domainereesao_existe->update([
                                    'typeconcours_id'=>null,
                                    'modifie_le'=>now(),
                                    'modifie_par'=>Auth::user()->id,
                                ]);
                            }

                        }
                    }

                }
            }else if($request->enregistrement=="disciplinespecialite"){
                $discipline=Discipline::where('mode',1)->where('id',$request->discipline)->first();
                if ($discipline) {
                    $discipline->specialites()->sync($request->specialites);
                }
            }else if($request->enregistrement=="domainereesaodiscipline"){
               
                $domainereesao=Domainereesao::where('mode',1)->where('id',$request->domainereesao)->first();
                
                if ($domainereesao) {

                    //Associer une Discipline au domaine REESAO
                    for ($i=0; $i <count($request->disciplines); $i++) { 
                        if ($domainereesao->disciplinesactives) {
                           
                            $discipline_existe=Discipline::where('mode',1)->where('domainereesao_id',$domainereesao->id)->where('id',$request->disciplines[$i])->first();
                           
                            if(!is_object($discipline_existe)){
                                $discipline_update=Discipline::find($request->disciplines[$i]);
                                $discipline_update->update([
                                    'domainereesao_id'=>$domainereesao->id,
                                    'modifie_le'=>now(),
                                    'modifie_par'=>Auth::user()->id,
                                ]);
                            }
                        }
                    }
                   
                    //Supprimer une discipline du domaine REESAO
                    for ($i=0; $i <count($domainereesao->disciplinesactives); $i++) { 
                      
                        if ($request->disciplines) {
                            $trouve=in_array(strval($domainereesao->disciplinesactives[$i]->id),$request->disciplines);
                            if(!$trouve){
                                $discipline_existe=Discipline::find($domainereesao->disciplinesactives[$i]->id);
                                $discipline_existe->update([
                                    'domainereesao_id'=>null,
                                    'modifie_le'=>now(),
                                    'modifie_par'=>Auth::user()->id,
                                ]);
                            }

                        }
                    }

                }
            }
            
            DB::commit();
            $resultat_enregistrement_parametrage_specialite="SUCCES";
        } catch (\Exception $e) {
            DB::rollback();
            dd($e);
            $resultat_enregistrement_parametrage_specialite="ECHEC";
        }

        return Redirect::route("espace.candidat.administrateur.parametrer")->with("resultat_enregistrement_parametrage_specialite", $resultat_enregistrement_parametrage_specialite );

    }

    public function lancerconcours(Request $request){
     
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $typesessions=Typesession::where('mode',1)->get();
        return Inertia::render('Recrutement/Espaceadministrateur/EspaceadministrateurConcours', [
            'currentPage'=>"CONCOURS",
            'utilisateurConnecte'=>new UserResource($user),
            'typesessions'=>$typesessions,
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement)
        ]);
    }

    public function chargerdocumentconcours(Request $request){
        
        if (  $request->doc=="procedure_inscription" || 
            $request->doc=="assistants_condition_candidature" || 
            $request->doc=="assistants_piece_fournir" || 
            $request->doc=="attaches_recherche_condition_candidature" || 
            $request->doc=="attaches_recherche_piece_fournir" || 
            $request->doc=="assistants_chef_clinique_condition_candidature" || 
            $request->doc=="assistants_chef_clinique_piece_fournir" || 
            $request->doc=="communique_periode_entretien" || 
            $request->doc=="liste_ue_fondamentale_assistants" || 
            $request->doc=="liste_ue_fondamentale_attaches_recherche" || 
            $request->doc==="liste_ue_fondamentale_assistants_chef_clinique" || 
            $request->doc=="guide_notation_entretien1" || 
            $request->doc=="guide_notation_entretien2" || 
            $request->odc=="document_derniere_minute1" || 
            $request->doc=="document_derniere_minute2" ) {
           
        }else{
            return Inertia::render('PageError');
        }

        $user=Auth::user();
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
       
        return Inertia::render('Recrutement/Espaceadministrateur/EspaceadministrateurChoixfichierconcours', [
            'currentPage'=>"CHANGERMESDOCUMENTS",
            'utilisateurConnecte'=>new UserResource($user),
            'codedocument'=>$request->doc,
            'enregistrement_effectue_avec_succee'=>$request->session()->get("enregistrement_effectue_avec_succee"),
            'concourslance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
        ]);

    }

    public function enregistrerdocument(Request $request){
       
        $procedure_inscription_create=null;
        $assistant_type_concours_create=null;
        $attache_recherche_type_concours_create=null;
        $assistants_chef_clinique_type_concours_create=null;
        $communique_periode_entretien_create=null;
        $liste_ue_fondamentale_assistants_create=null;
        $liste_ue_fondamentale_attaches_recherche_create=null;
        $liste_ue_fondamentale_assistants_chef_clinique_create=null;
        $guide_notation_entretien1_create=null;
        $guide_notation_entretien2_create=null;
        $document_derniere_minute1_create=null;
        $document_derniere_minute2_create=null;

        $resultat_enregistrement_concours_lance=null;
        $user=Auth::user();
        $concourslance=Concourslance::where('mode',1)->where('is_active',1)->first();
       
        ///////// ******* Procedure inscription ********* //////////
        if ($request->codedocument=="procedure_inscription") {
            $procedure_inscription_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $procedure_inscription_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$procedure_inscription_file->extension();
                
                $filename= $procedure_inscription_file->getClientOriginalName();
                $code_time=time();

                $procedure_inscription_create=Procedure_inscription::create([
                    'filename'=>$filename,
                    'extension'=>$procedure_inscription_file->extension(),
                    'url'=>"procedure_inscription_".$code_time.".pdf",
                    'thumb_url'=>"procedure_inscription_".$code_time.".".$procedure_inscription_file->extension(),
                    'thumb_path'=>"procedure_inscription",
                    'code'=>$codegeneresansextension,
                    'taille'=>$procedure_inscription_file->getSize(),
                    'cree_le'=>now(),
                    'modifie_le'=>now(),
                    'cree_par'=>$user->nom." ".$user->prenoms,
                    'modifie_par'=>$user->nom." ".$user->prenoms,
                    'mode'=>1,
                    'user_id'=>$user->id,
                    'path' =>  $procedure_inscription_file->storeAs('documentspublics', $codegenerewithextension,'public'),
                ]);

                if(is_object($procedure_inscription_create)){
                    $concourslance->update([
                        'procedure_inscription_id'=>$procedure_inscription_create->id
                    ]);
                }
                
                if ( is_object($procedure_inscription_create) ) {
                    $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                }

            }
       
        }
        
        ///////// ****** Assistants condition candidature ****** ////////////
        if ($request->codedocument=="assistants_condition_candidature") {
           
            $assistants_condition_candidature_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $assistants_condition_candidature_file ) {
                
                $codegeneresansextension_assistants_condition_candidature=$this->genererCodeNumerique(12);
                $code_time_assistants_condition_candidature=time();

                $codegenerewithextension_assistants_condition_candidature=$codegeneresansextension_assistants_condition_candidature.'.'.$assistants_condition_candidature_file->extension();
                $filename_assistants_condition_candidature= $assistants_condition_candidature_file->getClientOriginalName();
                
                $assistant_condition_candidature_create=Assistant_condition_candidature::create([
                    'filename'=>$filename_assistants_condition_candidature,
                    'extension'=>$assistants_condition_candidature_file->extension(),
                    'url'=>"assistants_condition_candidature_".$code_time_assistants_condition_candidature.".pdf",
                    'thumb_url'=>"assistants_condition_candidature_".$code_time_assistants_condition_candidature.".".$assistants_condition_candidature_file->extension(),
                    'thumb_path'=>"assistants_condition_candidature",
                    'code'=>$codegeneresansextension_assistants_condition_candidature,
                    'taille'=>$assistants_condition_candidature_file->getSize(),
                    'path' => $assistants_condition_candidature_file->storeAs('documentspublics', $codegenerewithextension_assistants_condition_candidature,'public'),

                    'cree_le'=>now(),
                    'modifie_le'=>now(),
                    'cree_par'=>$user->nom." ".$user->prenoms,
                    'modifie_par'=>$user->nom." ".$user->prenoms,
                    'mode'=>1,
                    'user_id'=>$user->id,

                ]);
               
                if(is_object($assistant_condition_candidature_create)){
                    $concourslance->update([
                        'assistant_condition_candidature_id'=>$assistant_condition_candidature_create->id
                    ]);
                }
                if ( is_object( $assistant_condition_candidature_create) ) {
                    $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                }

            }
        }
       
        ///////// ****** Assistants piece fournir ****** ////////////
        if ($request->codedocument=="assistants_piece_fournir") {
            $assistants_piece_fournir_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $assistants_piece_fournir_file ) {
                
                $codegeneresansextension_assistants_piece_fournir=$this->genererCodeNumerique(12);
                $code_time_assistants_piece_fournir=time();
                $codegenerewithextension_assistants_piece_fournir=$codegeneresansextension_assistants_piece_fournir.'.'.$assistants_piece_fournir_file->extension();
                $filename_assistants_piece_fournir= $assistants_piece_fournir_file->getClientOriginalName();
                
                $assistant_piece_fournir_create=Assistant_piece_fournir::create([
                    'filename'=>$filename_assistants_piece_fournir,
                    'extension'=>$assistants_piece_fournir_file->extension(),
                    'url'=>"assistants_piece_fournir_".$code_time_assistants_piece_fournir.".pdf",
                    'thumb_url'=>"assistants_piece_fournir_".$code_time_assistants_piece_fournir.".".$assistants_piece_fournir_file->extension(),
                    'thumb_path'=>"assistants_piece_fournir",
                    'code'=>$codegeneresansextension_assistants_piece_fournir,
                    'taille'=>$assistants_piece_fournir_file->getSize(),
                    'path' => $assistants_piece_fournir_file->storeAs('documentspublics', $codegenerewithextension_assistants_piece_fournir,'public'),
                    
                    'cree_le'=>now(),
                    'modifie_le'=>now(),
                    'cree_par'=>$user->nom." ".$user->prenoms,
                    'modifie_par'=>$user->nom." ".$user->prenoms,
                    'mode'=>1,
                    'user_id'=>$user->id,

                ]);

                if(is_object($assistant_piece_fournir_create)){
                    $concourslance->update([
                        'assistant_piece_fournir_id'=>$assistant_piece_fournir_create->id
                    ]);
                }
                
                if ( is_object( $assistant_piece_fournir_create) ) {
                    $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                }
                
            }
        }

        ///////// ****** Attaches de recherche condition candidature ****** ////////////
        if ($request->codedocument=="attaches_recherche_condition_candidature") {
            $attaches_recherche_condition_candidature_file = $request->file('fichierselectionne');

            if ( $request->has('fichierselectionne') && $attaches_recherche_condition_candidature_file ) {
                
                $codegeneresansextension_attaches_recherche_condition_candidature=$this->genererCodeNumerique(12);
                $code_time_attaches_recherche_condition_candidature=time();
                $codegenerewithextension_attaches_recherche_condition_candidature=$codegeneresansextension_attaches_recherche_condition_candidature.'.'.$attaches_recherche_condition_candidature_file->extension();
                $filename_attaches_recherche_condition_candidature= $attaches_recherche_condition_candidature_file->getClientOriginalName();
                
                $attache_recherche_condition_candidature_create=Attache_recherche_condition_candidature::create([
                    
                    'filename'=>$filename_attaches_recherche_condition_candidature,
                    'extension'=>$attaches_recherche_condition_candidature_file->extension(),
                    'url'=>"attaches_recherche_condition_candidature_".$code_time_attaches_recherche_condition_candidature.".pdf",
                    'thumb_url'=>"attaches_recherche_condition_candidature_".$code_time_attaches_recherche_condition_candidature.".".$attaches_recherche_condition_candidature_file->extension(),
                    'thumb_path'=>"attaches_recherche_condition_candidature",
                    'code'=>$codegeneresansextension_attaches_recherche_condition_candidature,
                    'taille'=>$attaches_recherche_condition_candidature_file->getSize(),
                    'path' => $attaches_recherche_condition_candidature_file->storeAs('documentspublics', $codegenerewithextension_attaches_recherche_condition_candidature,'public'),

                    'cree_le'=>now(),
                    'modifie_le'=>now(),
                    'cree_par'=>$user->nom." ".$user->prenoms,
                    'modifie_par'=>$user->nom." ".$user->prenoms,
                    'mode'=>1,
                    'user_id'=>$user->id,

                ]);

                if(is_object($attache_recherche_condition_candidature_create)){
                    $concourslance->update([
                        'attache_recherche_condition_candidature_id'=>$attache_recherche_condition_candidature_create->id
                    ]);
                }
                
                if ( is_object($attache_recherche_condition_candidature_create) ) {
                    $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                }

            }

        }
        
        ///////// ****** Attaches de recherche piece fournir ****** ////////////
        if ($request->codedocument=="attaches_recherche_piece_fournir") {
            $attaches_recherche_piece_fournir_file = $request->file('fichierselectionne');

            if ( $request->has('fichierselectionne') && $attaches_recherche_piece_fournir_file ) {
                
                $codegeneresansextension_attaches_recherche_piece_fournir=$this->genererCodeNumerique(12);
                $code_time_attaches_recherche_piece_fournir=time();
                $codegenerewithextension_attaches_recherche_piece_fournir=$codegeneresansextension_attaches_recherche_piece_fournir.'.'.$attaches_recherche_piece_fournir_file->extension();
                $filename_attaches_recherche_piece_fournir= $attaches_recherche_piece_fournir_file->getClientOriginalName();
                
                $attache_recherche_piece_fournir_create=Attache_recherche_piece_fournir::create([
                    
                    'filename'=>$filename_attaches_recherche_piece_fournir,
                    'extension'=>$attaches_recherche_piece_fournir_file->extension(),
                    'url'=>"attaches_recherche_piece_fournir_".$code_time_attaches_recherche_piece_fournir.".pdf",
                    'thumb_url'=>"attaches_recherche_piece_fournir_".$code_time_attaches_recherche_piece_fournir.".".$attaches_recherche_piece_fournir_file->extension(),
                    'thumb_path'=>"attaches_recherche_piece_fournir",
                    'code'=>$codegeneresansextension_attaches_recherche_piece_fournir,
                    'taille'=>$attaches_recherche_piece_fournir_file->getSize(),
                    'path' => $attaches_recherche_piece_fournir_file->storeAs('documentspublics', $codegenerewithextension_attaches_recherche_piece_fournir,'public'),

                    'cree_le'=>now(),
                    'modifie_le'=>now(),
                    'cree_par'=>$user->nom." ".$user->prenoms,
                    'modifie_par'=>$user->nom." ".$user->prenoms,
                    'mode'=>1,
                    'user_id'=>$user->id,

                ]);
                
                if(is_object($attache_recherche_piece_fournir_create)){
                    $concourslance->update([
                        'attache_recherche_piece_fournir_id'=>$attache_recherche_piece_fournir_create->id
                    ]);
                }

                if ( is_object($attache_recherche_piece_fournir_create) ) {
                    $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                }

            }

        }

        ///////// ****** Assistants chef de clinique condition candidature ****** ////////////
        if ($request->codedocument=="assistants_chef_clinique_condition_candidature") {
            $assistants_chef_clinique_condition_candidature_file = $request->file('fichierselectionne');
            if ( ( $request->has('fichierselectionne') && $assistants_chef_clinique_condition_candidature_file ) ) {
                
                $codegeneresansextension_assistants_chef_clinique_condition_candidature=$this->genererCodeNumerique(12);
                $code_time_assistants_chef_clinique_condition_candidature=time();

                $codegenerewithextension_assistants_chef_clinique_condition_candidature=$codegeneresansextension_assistants_chef_clinique_condition_candidature.'.'.$assistants_chef_clinique_condition_candidature_file->extension();
                $filename_assistants_chef_clinique_condition_candidature= $assistants_chef_clinique_condition_candidature_file->getClientOriginalName();

                $assistants_chef_clinique_condition_candidature_create=Assistant_chef_clinique_condition_candidature::create([
                    'filename'=>$filename_assistants_chef_clinique_condition_candidature,
                    'extension'=>$assistants_chef_clinique_condition_candidature_file->extension(),
                    'url'=>"assistants_chef_clinique_condition_candidature_".$code_time_assistants_chef_clinique_condition_candidature.".pdf",
                    'thumb'=>"assistants_chef_clinique_condition_candidature_".$code_time_assistants_chef_clinique_condition_candidature.".".$assistants_chef_clinique_condition_candidature_file->extension(),
                    'thumb'=>"assistants_chef_clinique_condition_candidature",
                    'code'=>$codegeneresansextension_assistants_chef_clinique_condition_candidature,
                    'taille'=>$assistants_chef_clinique_condition_candidature_file->getSize(),
                    'path' => $assistants_chef_clinique_condition_candidature_file->storeAs('documentspublics', $codegenerewithextension_assistants_chef_clinique_condition_candidature,'public'),

                    'cree_le'=>now(),
                    'modifie_le'=>now(),
                    'cree_par'=>$user->nom." ".$user->prenoms,
                    'modifie_par'=>$user->nom." ".$user->prenoms,
                    'mode'=>1,
                    'user_id'=>$user->id,

                ]);
           
                if(is_object($assistants_chef_clinique_condition_candidature_create)){
                    $concourslance->update([
                        'assistant_chef_clinique_condition_candidature_id'=>$assistants_chef_clinique_condition_candidature_create->id
                    ]);
                }
                if ( is_object($assistants_chef_clinique_condition_candidature_create) ) {
                    $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                }

            }

        }
        
        ///////// ****** Assistants chef de clinique piece fournir ****** ////////////
        if ($request->codedocument=="assistants_chef_clinique_piece_fournir") {
            $assistants_chef_clinique_piece_fournir_file = $request->file('fichierselectionne');
            if ( ( $request->has('fichierselectionne') && $assistants_chef_clinique_piece_fournir_file ) ) {
                
                $codegeneresansextension_assistants_chef_clinique_piece_fournir=$this->genererCodeNumerique(12);
                $code_time_assistants_chef_clinique_piece_fournir=time();
                $codegenerewithextension_assistants_chef_clinique_piece_fournir=$codegeneresansextension_assistants_chef_clinique_piece_fournir.'.'.$assistants_chef_clinique_piece_fournir_file->extension();
                $filename_assistants_chef_clinique_piece_fournir= $assistants_chef_clinique_piece_fournir_file->getClientOriginalName();
                
                $assistants_chef_clinique_piece_fournir_create=Assistant_chef_clinique_piece_fournir::create([
                    
                    'filename'=>$filename_assistants_chef_clinique_piece_fournir,
                    'extension'=>$assistants_chef_clinique_piece_fournir_file->extension(),
                    'url'=>"assistants_chef_clinique_piece_fournir_".$code_time_assistants_chef_clinique_piece_fournir.".pdf",
                    'thumb_url'=>"assistants_chef_clinique_piece_fournir_".$code_time_assistants_chef_clinique_piece_fournir.".".$assistants_chef_clinique_piece_fournir_file->extension(),
                    'thumb_path'=>"assistants_chef_clinique_piece_fournir",
                    'code'=>$codegeneresansextension_assistants_chef_clinique_piece_fournir,
                    'taille'=>$assistants_chef_clinique_piece_fournir_file->getSize(),
                    'path' => $assistants_chef_clinique_piece_fournir_file->storeAs('documentspublics', $codegenerewithextension_assistants_chef_clinique_piece_fournir,'public'),

                    'cree_le'=>now(),
                    'modifie_le'=>now(),
                    'cree_par'=>$user->nom." ".$user->prenoms,
                    'modifie_par'=>$user->nom." ".$user->prenoms,
                    'mode'=>1,
                    'user_id'=>$user->id,

                ]);

                if(is_object($assistants_chef_clinique_piece_fournir_create)){
                    $concourslance->update([
                        'assistant_chef_clinique_piece_fournir_id'=>$assistants_chef_clinique_piece_fournir_create->id
                    ]);
                }
                
                if ( is_object($assistants_chef_clinique_piece_fournir_create) ) {
                    $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                }

            }

        }
        
        ///////// ******* communique relatief à la periode des entretiens ********* //////////
        if ($request->codedocument=="communique_periode_entretien") {
            $communique_periode_entretien_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $communique_periode_entretien_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$communique_periode_entretien_file->extension();
                
                $filename= $communique_periode_entretien_file->getClientOriginalName();
                $code_time=time();
                
                $communique_periode_entretien_create=Communique_periode_entretien::create([
                    'filename'=>$filename,
                    'extension'=>$communique_periode_entretien_file->extension(),
                    'url'=>"communique_relatife_periode_entretiens_".$code_time.".pdf",
                    'thumb_url'=>"communique_relatife_periode_entretiens_".$code_time.".".$communique_periode_entretien_file->extension(),
                    'thumb_path'=>"communique_relatife_periode_entretiens",
                    'code'=>$codegeneresansextension,
                    'taille'=>$communique_periode_entretien_file->getSize(),
                    'cree_le'=>now(),
                    'modifie_le'=>now(),
                    'cree_par'=>$user->nom." ".$user->prenoms,
                    'modifie_par'=>$user->nom." ".$user->prenoms,
                    'mode'=>1,
                    'user_id'=>$user->id,
                    'path' => $communique_periode_entretien_file->storeAs('documentspublics', $codegenerewithextension,'public'),
                ]);

                if(is_object($communique_periode_entretien_create)){
                    $concourslance->update([
                        'communique_periode_entretien_id'=>$communique_periode_entretien_create->id
                    ]);
                }
                
                if ( is_object($communique_periode_entretien_create) ) {
                    $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                }

            }

        }
        
        ///////// ******* liste des ue fondamentales par discipline assistants ********* //////////
        if ($request->codedocument=="liste_ue_fondamentale_assistants") {
            $liste_ue_fondamentale_assistants_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $liste_ue_fondamentale_assistants_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$liste_ue_fondamentale_assistants_file->extension();
                
                $filename= $liste_ue_fondamentale_assistants_file->getClientOriginalName();
                $code_time=time();
                
                $liste_ue_fondamentale_assistants_create=Liste_ue_fondamentale_assistant::create([
                    'filename'=>$filename,
                    'extension'=>$liste_ue_fondamentale_assistants_file->extension(),
                    'url'=>"liste_des_ue_fondamentales_par_discipline_assistants_".$code_time.".pdf",
                    'thumb_url'=>"liste_des_ue_fondamentales_par_discipline_assistants_".$code_time.".".$liste_ue_fondamentale_assistants_file->extension(),
                    'thumb_path'=>"liste_des_ue_fondamentales_par_discipline_assistants",
                    'code'=>$codegeneresansextension,
                    'taille'=>$liste_ue_fondamentale_assistants_file->getSize(),
                    'cree_le'=>now(),
                    'modifie_le'=>now(),
                    'cree_par'=>$user->nom." ".$user->prenoms,
                    'modifie_par'=>$user->nom." ".$user->prenoms,
                    'mode'=>1,
                    'user_id'=>$user->id,
                    'path' => $liste_ue_fondamentale_assistants_file->storeAs('documentspublics', $codegenerewithextension,'public'),
                ]);

                if(is_object($liste_ue_fondamentale_assistants_create)){
                    $concourslance->update([
                        'liste_ue_fondamentale_assistant_id'=>$liste_ue_fondamentale_assistants_create->id
                    ]);
                }
               
                if ( is_object($liste_ue_fondamentale_assistants_create) ) {
                    $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                }

            }

        }
        
        ///////// ******* liste des ue fondamentales par discipline Attaches de recherche ********* //////////
        if ($request->codedocument=="liste_ue_fondamentale_attaches_recherche") {
            $liste_ue_fondamentale_attaches_recherche_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $liste_ue_fondamentale_attaches_recherche_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$liste_ue_fondamentale_attaches_recherche_file->extension();
                
                $filename= $liste_ue_fondamentale_attaches_recherche_file->getClientOriginalName();
                $code_time=time();
                
                $liste_ue_fondamentale_attaches_recherche_create=Liste_ue_fondamentale_attaches_recherche::create([
                    'filename'=>$filename,
                    'extension'=>$liste_ue_fondamentale_attaches_recherche_file->extension(),
                    'url'=>"liste_des_ue_fondamentales_par_discipline_attaches_recherche_".$code_time.".pdf",
                    'thumb_url'=>"liste_des_ue_fondamentales_par_discipline_attaches_recherche_".$code_time.".".$liste_ue_fondamentale_attaches_recherche_file->extension(),
                    'thumb_path'=>"liste_des_ue_fondamentales_par_discipline_attaches_recherche",
                    'code'=>$codegeneresansextension,
                    'taille'=>$liste_ue_fondamentale_attaches_recherche_file->getSize(),
                    'cree_le'=>now(),
                    'modifie_le'=>now(),
                    'cree_par'=>$user->nom." ".$user->prenoms,
                    'modifie_par'=>$user->nom." ".$user->prenoms,
                    'mode'=>1,
                    'user_id'=>$user->id,
                    'path' => $liste_ue_fondamentale_attaches_recherche_file->storeAs('documentspublics', $codegenerewithextension,'public'),
                ]);
                
                if(is_object($liste_ue_fondamentale_attaches_recherche_create)){
                    $concourslance->update([
                        'liste_ue_fondamentale_attaches_recherche_id'=>$liste_ue_fondamentale_attaches_recherche_create->id
                    ]);
                }

                if ( is_object($liste_ue_fondamentale_attaches_recherche_create) ) {
                    $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                }

            }

        }
        
        ///////// ******* liste des ue fondamentales par discipline Assistants chef de clinique ********* //////////
        if ($request->codedocument=="liste_ue_fondamentale_assistants_chef_clinique") {
            $liste_ue_fondamentale_assistants_chef_clinique_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $liste_ue_fondamentale_assistants_chef_clinique_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$liste_ue_fondamentale_assistants_chef_clinique_file->extension();
                
                $filename= $liste_ue_fondamentale_assistants_chef_clinique_file->getClientOriginalName();
                $code_time=time();
                
                $liste_ue_fondamentale_assistants_chef_clinique_create=Liste_ue_fondamentale_assistants_chef_clinique::create([
                    'filename'=>$filename,
                    'extension'=>$liste_ue_fondamentale_assistants_chef_clinique_file->extension(),
                    'url'=>"liste_des_ue_fondamentales_par_discipline_assistants_chef_clinique_".$code_time.".pdf",
                    'thumb_url'=>"liste_des_ue_fondamentales_par_discipline_assistants_chef_clinique_".$code_time.".".$liste_ue_fondamentale_assistants_chef_clinique_file->extension(),
                    'thumb_path'=>"liste_des_ue_fondamentales_par_discipline_assistants_chef_clinique",
                    'code'=>$codegeneresansextension,
                    'taille'=>$liste_ue_fondamentale_assistants_chef_clinique_file->getSize(),
                    'cree_le'=>now(),
                    'modifie_le'=>now(),
                    'cree_par'=>$user->nom." ".$user->prenoms,
                    'modifie_par'=>$user->nom." ".$user->prenoms,
                    'mode'=>1,
                    'user_id'=>$user->id,
                    'path' => $liste_ue_fondamentale_assistants_chef_clinique_file->storeAs('documentspublics', $codegenerewithextension,'public'),
                ]);
                
                if(is_object($liste_ue_fondamentale_assistants_chef_clinique_create)){
                    $concourslance->update([
                        'liste_ue_fondamentale_assistants_chef_clinique_id'=>$liste_ue_fondamentale_assistants_chef_clinique_create->id
                    ]);
                }

                if ( is_object($liste_ue_fondamentale_assistants_chef_clinique_create) ) {
                    $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                }

            }

        }
        
        ///////// ******* Guide notation entretien 1 ********* //////////
        if ($request->codedocument=="guide_notation_entretien1") {
            $guide_notation_entretien1_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $guide_notation_entretien1_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$guide_notation_entretien1_file->extension();
                
                $filename= $guide_notation_entretien1_file->getClientOriginalName();
                $code_time=time();
                
                $guide_notation_entretien1_create=Guide_notation_entretien1::create([
                    'filename'=>$filename,
                    'extension'=>$guide_notation_entretien1_file->extension(),
                    'url'=>"guide_notation_entretien_1_".$code_time.".pdf",
                    'thumb_url'=>"guide_notation_entretien_1_".$code_time.".".$guide_notation_entretien1_file->extension(),
                    'thumb_path'=>"guide_notation_entretien_1",
                    'code'=>$codegeneresansextension,
                    'taille'=>$guide_notation_entretien1_file->getSize(),
                    'cree_le'=>now(),
                    'modifie_le'=>now(),
                    'cree_par'=>$user->nom." ".$user->prenoms,
                    'modifie_par'=>$user->nom." ".$user->prenoms,
                    'mode'=>1,
                    'user_id'=>$user->id,
                    'path' => $guide_notation_entretien1_file->storeAs('documentspublics', $codegenerewithextension,'public'),
                ]);

                if(is_object($guide_notation_entretien1_create)){
                    $concourslance->update([
                        'guide_notation_entretien1_id'=>$guide_notation_entretien1_create->id
                    ]);
                }
                
                if ( is_object($guide_notation_entretien1_create) ) {
                    $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                }

            }

        }
        
        ///////// ******* Guide notation entretien 2 ********* //////////
        if ($request->codedocument=="guide_notation_entretien2") {
            $guide_notation_entretien2_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $guide_notation_entretien2_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$guide_notation_entretien2_file->extension();
                
                $filename= $guide_notation_entretien2_file->getClientOriginalName();
                $code_time=time();
                
                $guide_notation_entretien2_create=Guide_notation_entretien2::create([
                    'filename'=>$filename,
                    'extension'=>$guide_notation_entretien2_file->extension(),
                    'url'=>"guide_notation_entretien_2_".$code_time.".pdf",
                    'thumb_url'=>"guide_notation_entretien_2_".$code_time.".".$guide_notation_entretien2_file->extension(),
                    'thumb_path'=>"guide_notation_entretien_2",
                    'code'=>$codegeneresansextension,
                    'taille'=>$guide_notation_entretien2_file->getSize(),
                    'cree_le'=>now(),
                    'modifie_le'=>now(),
                    'cree_par'=>$user->nom." ".$user->prenoms,
                    'modifie_par'=>$user->nom." ".$user->prenoms,
                    'mode'=>1,
                    'user_id'=>$user->id,
                    'path' => $guide_notation_entretien2_file->storeAs('documentspublics', $codegenerewithextension,'public'),
                ]);

                if(is_object($guide_notation_entretien2_create)){
                    $concourslance->update([
                        'guide_notation_entretien2_id'=>$guide_notation_entretien2_create->id
                    ]);
                }
                
                if ( is_object($guide_notation_entretien2_create) ) {
                    $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                }

            }
        }

        ///////// ******* Document de la derniere minute 1 ********* //////////
        if ($request->codedocument=="document_derniere_minute1") {
            $document_derniere_minute1_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $document_derniere_minute1_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$document_derniere_minute1_file->extension();
                
                $filename= $document_derniere_minute1_file->getClientOriginalName();
                $code_time=time();
                
                $document_derniere_minute1_create=Autre_document1::create([
                    'filename'=>$filename,
                    'extension'=>$document_derniere_minute1_file->extension(),
                    'url'=>"document_derniere_minute_1_".$code_time.".pdf",
                    'thumb_url'=>"document_derniere_minute_1_".$code_time.".".$document_derniere_minute1_file->extension(),
                    'thumb_path'=>"document_derniere_minute_1",
                    'code'=>$codegeneresansextension,
                    'taille'=>$document_derniere_minute1_file->getSize(),
                    'cree_le'=>now(),
                    'modifie_le'=>now(),
                    'cree_par'=>$user->nom." ".$user->prenoms,
                    'modifie_par'=>$user->nom." ".$user->prenoms,
                    'mode'=>1,
                    'user_id'=>$user->id,
                    'path' => $document_derniere_minute1_file->storeAs('documentspublics', $codegenerewithextension,'public'),
                ]);

                if(is_object($document_derniere_minute1_create)){
                    $concourslance->update([
                        'autre_document1_id'=>$document_derniere_minute1_create->id
                    ]);
                }
                
                if ( is_object($document_derniere_minute1_create) ) {
                    $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                }

            }
        }

        ///////// ******* Document de la derniere minute 2 ********* //////////
        if ($request->codedocument=="document_derniere_minute2") {
            $document_derniere_minute2_file = $request->file('fichierselectionne');
            if ( $request->has('fichierselectionne') && $document_derniere_minute2_file ) {
                
                $codegeneresansextension=$this->genererCodeNumerique(12);
                $codegenerewithextension=$codegeneresansextension.'.'.$document_derniere_minute2_file->extension();
                
                $filename= $document_derniere_minute2_file->getClientOriginalName();
                $code_time=time();
                
                $document_derniere_minute2_create=Autre_document2::create([
                    'filename'=>$filename,
                    'extension'=>$document_derniere_minute2_file->extension(),
                    'url'=>"document_derniere_minute_2_".$code_time.".pdf",
                    'thumb_url'=>"document_derniere_minute_2_".$code_time.".".$document_derniere_minute2_file->extension(),
                    'thumb_path'=>"document_derniere_minute_2",
                    'code'=>$codegeneresansextension,
                    'taille'=>$document_derniere_minute2_file->getSize(),
                    'cree_le'=>now(),
                    'modifie_le'=>now(),
                    'cree_par'=>$user->nom." ".$user->prenoms,
                    'modifie_par'=>$user->nom." ".$user->prenoms,
                    'mode'=>1,
                    'user_id'=>$user->id,
                    'path' => $document_derniere_minute2_file->storeAs('documentspublics', $codegenerewithextension,'public'),
                ]);

                if(is_object($document_derniere_minute2_create)){
                    $concourslance->update([
                        'autre_document2_id'=>$document_derniere_minute2_create->id
                    ]);
                }
                
                if ( is_object($document_derniere_minute2_create) ) {
                    $enregistrement_effectue_avec_succee="Enregistrement effectué avec succès";
                }

            }

        }
        
        return Redirect::route("espace.candidat.administrateur.modifierconcourslance", [$concourslance->code])->with("resultat_enregistrement_document_concours", $enregistrement_effectue_avec_succee );

    }

    public function enregistrerlancementconcours(Request $request){
    
        $request->validate([
            'concours' => 'required|string|max:255',
            'anneeconcours' => 'required|string|max:255',
        ]);
       
        $user=Auth::user();
        
        $concourslance_sessionpassee=Concourslance::where('mode',1)->where('is_active',1)->first();
        if(is_object($concourslance_sessionpassee)){
            $concourslance_sessionpassee->update([
                'is_active'=>0
            ]);
        }

        DB::beginTransaction();
        try {
          
            $typeconcours_assistants=Typeconcours::where('code',"ATS")->first();
            $typeconcours_attaches_recherche=Typeconcours::where('code',"ATR")->first();
            $typeconcours_assistants_chef_clinique=Typeconcours::where('code',"ACC")->first();
            if(is_object($typeconcours_assistants)){
                $typeconcours_assistants->update([
                    'mode'=>$request->statut_assistants
                ]);
            }
            if(is_object($typeconcours_attaches_recherche)){
                $typeconcours_attaches_recherche->update([
                    'mode'=>$request->statut_attaches_recherche
                ]);
            }
            if(is_object($typeconcours_assistants_chef_clinique)){
                $typeconcours_assistants_chef_clinique->update([
                    'mode'=>$request->statut_assistants_chef_clinique
                ]);
            }
             
            $codegenere_concourslance=$this->genererCodeNumerique(12);
            $Concourslance_create=Concourslance::create([
                'anneeconcours'=>$request->anneeconcours,
                'libelle'=>$request->anneeconcours,
                'code'=>$codegenere_concourslance,
                'description'=>ConcoursInfos::DESCRIPTION->value,
                'abreviation'=>ConcoursInfos::ABREVIATION->value,
                'typesession_id'=>$request->concours,
                'statut_assistants'=>$request->statut_assistants,
                'statut_assistant_chef_clinique'=>$request->statut_assistants_chef_clinique,
                'statut_attaches_recherche'=>$request->statut_attaches_recherche,
                'cree_par'=>$user->nom." ".$user->prenoms,
                'cree_le'=>now(),
                'modifie_par'=>$user->nom." ".$user->prenoms,
                'modifie_le'=>now(),
                'mode'=>1,
                'is_active'=>1,
                'user_id'=>$user->id,

                'date_lancement_concours'=>$request->date_lancement_concours,
                'date_debut_inscription'=>$request->date_debut_inscription,
                'date_fin_inscription'=>$request->date_fin_inscription,
                'site_inscription'=>$request->site_inscription,
                'date_debut_reception_dossier'=>$request->date_debut_reception_dossier,
                'date_fin_reception_dossier'=>$request->date_fin_reception_dossier,
                'site_reception_dossier'=>$request->site_reception_dossier,
                'date_debut_entretien'=>$request->date_debut_entretien,
                'date_fin_entretien'=>$request->date_fin_entretien,
                'site_entretien'=>$request->site_entretien,
                'date_debut_deliberation'=>$request->date_debut_deliberation,
                'date_fin_deliberation'=>$request->date_fin_deliberation,
                'site_deliberation'=>$request->site_deliberation,

            ]);

            DB::commit();
            $resultat_enregistrement_concours_lance="SUCCES";
        } catch (\Exception $e) {
          
            DB::rollback();
            $resultat_enregistrement_concours_lance="ECHEC";
        }
       
        return Redirect::route("espace.candidat.administrateur.gestionconcours")->with("resultat_enregistrement_concours_lance", $resultat_enregistrement_concours_lance );

    }

    public function voirapercudocumentconcours(Request $request){
       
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

    public function modifierconcourslance(Request $request){
        
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->where('code',$request->code)->first();
        $user=Auth::user();
        $sessionrecrutement=Sessionrecrutement::where('mode',1)->orderBy('cree_le','ASC')->first();
        $typesessions=Typesession::where('mode',1)->get();
        
        return Inertia::render('Recrutement/Espaceadministrateur/EspaceadministrateurModificationconcourslance', [
            'currentPage'=>"CONCOURS",
            'utilisateurConnecte'=>new UserResource($user),
            'typesessions'=>$typesessions,
            'concoursrecemmentlance'=>$concoursrecemmentlance?new ConcourslanceResource($concoursrecemmentlance):null,
            'sessionrecrutement'=>new SessionrecrutementResource($sessionrecrutement),
            'resultat_retirer_documentconcours'=>$request->session()->get("resultat_retirer_documentconcours"),
            'resultat_modification_concours_lance'=>$request->session()->get("resultat_modification_concours_lance"),
            'resultat_enregistrement_document_concours'=>$request->session()->get("resultat_enregistrement_document_concours")
        ]);

    }

    public function supprimerdocumentconcours(Request $request){
        
        $path_fichier=null;
        $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();
        $message_retrait=null;

        if ($request->code_fichier_supprime) {

            $procedure_inscription=Procedure_inscription::where('mode',1)->where('code',$request->code_fichier_supprime)->first();
            
            if (is_object($procedure_inscription)) {
                if (Storage::disk('public')->exists($procedure_inscription->path)) {
                    Storage::disk('public')->delete($procedure_inscription->path);
                }
                $procedure_inscription->delete();
                if ($concoursrecemmentlance) {
                    $concoursrecemmentlance->update([
                        'procedure_inscription_id'=>null
                    ]);
                }
                $message_retrait="Procedure d'inscription retirée avec succès";
            }

            $communique_periode_entretien=Communique_periode_entretien::where('mode',1)->where('code',$request->code_fichier_supprime)->first();
            if (is_object($communique_periode_entretien)) {
                if (Storage::disk('public')->exists($communique_periode_entretien->path)) {
                    Storage::disk('public')->delete($communique_periode_entretien->path);
                }
                $communique_periode_entretien->delete();
                if ($concoursrecemmentlance) {
                    $concoursrecemmentlance->update([
                        'communique_periode_entretien_id'=>null
                    ]);
                }
                $message_retrait="Communiqué relatif à la periode des entretien retiré avec succès";
            }
            
            $assistant_condition_candidature=Assistant_condition_candidature::where('mode',1)->where('code',$request->code_fichier_supprime)->first();
            if (is_object($assistant_condition_candidature)) {
                if (Storage::disk('public')->exists($assistant_condition_candidature->path)) {
                    Storage::disk('public')->delete($assistant_condition_candidature->path);
                }
               
                if ($assistant_condition_candidature) {
                    $assistant_condition_candidature->delete();
                }
                
                $message_retrait="Condition de candidature ASSISTANTS retirée avec succès";
            }
            
            $assistant_piece_fournir=Assistant_piece_fournir::where('mode',1)->where('code',$request->code_fichier_supprime)->first();
            if (is_object($assistant_piece_fournir)) {
                if (Storage::disk('public')->exists($assistant_piece_fournir->path)) {
                    Storage::disk('public')->delete($assistant_piece_fournir->path);
                }
               
                if ($assistant_piece_fournir) {
                    $assistant_piece_fournir->delete();
                }
                
                $message_retrait="Pièce à fournir ASSISTANTS retirée avec succès";
            }
            

            $attache_recherche_condition_candidature=Attache_recherche_condition_candidature::where('mode',1)->where('code',$request->code_fichier_supprime)->first();
            if (is_object($attache_recherche_condition_candidature)) {
                if (Storage::disk('public')->exists($attache_recherche_condition_candidature->path)) {
                    Storage::disk('public')->delete($attache_recherche_condition_candidature->path);
                }

                if ($attache_recherche_condition_candidature) {
                    $attache_recherche_condition_candidature->delete();
                }
                $message_retrait="Condition de candidature ATTACHES DE RECHERCHE retirée avec succès";
            }

            $attache_recherche_piece_fournir=Attache_recherche_piece_fournir::where('mode',1)->where('code',$request->code_fichier_supprime)->first();
            if (is_object($attache_recherche_piece_fournir)) {
                if (Storage::disk('public')->exists($attache_recherche_piece_fournir->path)) {
                    Storage::disk('public')->delete($attache_recherche_piece_fournir->path);
                }

                if ($attache_recherche_piece_fournir) {
                    $attache_recherche_piece_fournir->delete();
                }
                $message_retrait="Piece à fournir ATTACHES DE RECHERCHE retirée avec succès";
            }
            
            $assistant_chef_clinique_condition_candidature=Assistant_chef_clinique_condition_candidature::where('mode',1)->where('code',$request->code_fichier_supprime)->first();
            if (is_object($assistant_chef_clinique_condition_candidature)) {
                if (Storage::disk('public')->exists($assistant_chef_clinique_condition_candidature->path)) {
                    Storage::disk('public')->delete($assistant_chef_clinique_condition_candidature->path);
                }
               
                if ($assistant_chef_clinique_condition_candidature) {
                    $assistant_chef_clinique_condition_candidature->delete();
                }
                
                $message_retrait="Condition de candidature ASSISTANTS CHEF CLINIQUE retirée avec succès";
            }

            $assistant_chef_clinique_piece_fournir=Assistant_chef_clinique_piece_fournir::where('mode',1)->where('code',$request->code_fichier_supprime)->first();
            if (is_object($assistant_chef_clinique_piece_fournir)) {
                if (Storage::disk('public')->exists($assistant_chef_clinique_piece_fournir->path)) {
                    Storage::disk('public')->delete($assistant_chef_clinique_piece_fournir->path);
                }
               
                if ($assistant_chef_clinique_piece_fournir) {
                    $assistant_chef_clinique_piece_fournir->delete();
                }
                
                $message_retrait="Pièces à fournir ASSISTANTS CHEF CLINIQUE retirée avec succès";
            }
            
            $liste_ue_fondamentale_assistant=Liste_ue_fondamentale_assistant::where('mode',1)->where('code',$request->code_fichier_supprime)->first();
            if (is_object($liste_ue_fondamentale_assistant)) {
                if (Storage::disk('public')->exists($liste_ue_fondamentale_assistant->path)) {
                    Storage::disk('public')->delete($liste_ue_fondamentale_assistant->path);
                }
                $liste_ue_fondamentale_assistant->delete();
                if ($concoursrecemmentlance) {
                    $concoursrecemmentlance->update([
                        'liste_ue_fondamentale_assistant_id'=>null
                    ]);
                }
                $message_retrait="Liste des UE fondamentales par discipline ASSISTANTS";
            }
            $liste_ue_fondamentale_attaches_recherche=Liste_ue_fondamentale_attaches_recherche::where('mode',1)->where('code',$request->code_fichier_supprime)->first();
            if (is_object($liste_ue_fondamentale_attaches_recherche)) {
                if (Storage::disk('public')->exists($liste_ue_fondamentale_attaches_recherche->path)) {
                    Storage::disk('public')->delete($liste_ue_fondamentale_attaches_recherche->path);
                }
                $liste_ue_fondamentale_attaches_recherche->delete();
                if ($concoursrecemmentlance) {
                    $concoursrecemmentlance->update([
                        'liste_ue_fondamentale_attaches_recherche_id'=>null
                    ]);
                }
                $message_retrait="Liste des UE fondamentales par discipline ATTACHES DE RECHERCHE";
            }
            $liste_ue_fondamentale_assistants_chef_clinique=Liste_ue_fondamentale_assistants_chef_clinique::where('mode',1)->where('code',$request->code_fichier_supprime)->first();
            if (is_object($liste_ue_fondamentale_assistants_chef_clinique)) {
                if (Storage::disk('public')->exists($liste_ue_fondamentale_assistants_chef_clinique->path)) {
                    Storage::disk('public')->delete($liste_ue_fondamentale_assistants_chef_clinique->path);
                }
                $liste_ue_fondamentale_assistants_chef_clinique->delete();
                if ($concoursrecemmentlance) {
                    $concoursrecemmentlance->update([
                        'liste_ue_fondamentale_assistants_chef_clinique_id'=>null
                    ]);
                }
                $message_retrait="Liste des UE fondamentales par discipline ASSISTANTS CHEF CLINIQUE";
            }

            $guide_notation_entretien1=Guide_notation_entretien1::where('mode',1)->where('code',$request->code_fichier_supprime)->first();
            if (is_object($guide_notation_entretien1)) {
                if (Storage::disk('public')->exists($guide_notation_entretien1->path)) {
                    Storage::disk('public')->delete($guide_notation_entretien1->path);
                }
                $guide_notation_entretien1->delete();
                if ($concoursrecemmentlance) {
                    $concoursrecemmentlance->update([
                        'guide_notation_entretien1_id'=>null
                    ]);
                }
                $message_retrait="Guide de notation entretien 1";
            }
            $guide_notation_entretien2=Guide_notation_entretien2::where('mode',1)->where('code',$request->code_fichier_supprime)->first();
            if (is_object($guide_notation_entretien2)) {
                if (Storage::disk('public')->exists($guide_notation_entretien2->path)) {
                    Storage::disk('public')->delete($guide_notation_entretien2->path);
                }
                $guide_notation_entretien2->delete();
                
                if ($concoursrecemmentlance) {
                    $concoursrecemmentlance->update([
                        'guide_notation_entretien2_id'=>null
                    ]);
                }
                $message_retrait="Guide de notation entretien 2";
            }
            $autre_document1=Autre_document1::where('mode',1)->where('code',$request->code_fichier_supprime)->first();
            if (is_object($autre_document1)) {
                if (Storage::disk('public')->exists($autre_document1->path)) {
                    Storage::disk('public')->delete($autre_document1->path);
                }
                if ($concoursrecemmentlance) {
                    $concoursrecemmentlance->update([
                        'autre_document1_id'=>null
                    ]);
                }
                $autre_document1->delete();
                $message_retrait="Document retiré avec succès";
            }
            $autre_document2=Autre_document2::where('mode',1)->where('code',$request->code_fichier_supprime)->first();
            if (is_object($autre_document2)) {
                if (Storage::disk('public')->exists($autre_document2->path)) {
                    Storage::disk('public')->delete($autre_document2->path);
                }
                if ($concoursrecemmentlance) {
                    $concoursrecemmentlance->update([
                        'autre_document2_id'=>null
                    ]);
                }
                $autre_document2->delete();
                $message_retrait="Document retiré avec succès";
            }
            
            return Redirect::route('espace.candidat.administrateur.modifierconcourslance', [ $concoursrecemmentlance->code ] )->with("resultat_retirer_documentconcours", $message_retrait );
        
        }
        $message_retrait="ECHEC";
        return Redirect::route('espace.candidat.administrateur.modifierconcourslance', [ $concoursrecemmentlance->code ] )->with("resultat_retirer_documentconcours", $message_retrait );
        
        //$post = Post::find(1);  
        //$post->delete(); // This sets the deleted_at column, instead of removing the record
        //$post = Post::withTrashed()->find(1);  
        //$post->restore(); // This removes the deleted_at timestamp

        //$procedure_inscription = Procedure_inscription::withTrashed()->where('code',$request->code_fichier_supprime)->first();  
            //dd($procedure_inscription);
            //$procedure_inscription->restore();

        //Restore all trashed records
        //$posts = Post::onlyTrashed()->get();
        //foreach ($posts as $post){
        //    if ($post && $post->trashed()) {
        //        $post->restore(); // Restores the product (sets deleted_at to null)
        //    }
        //}

        //Permanently Delete a Soft Deleted Record
        //$post = Post::withTrashed()->find(1);  
        //$post->forceDelete();

        //Use withTrashed() to include soft deleted records in your queries:
        //$posts = Post::withTrashed()->get(); // Retrieves all posts, including soft deleted ones

        //To only get soft deleted records, use onlyTrashed():
        //$deletedPosts = Post::onlyTrashed()->get(); // Retrieves only soft deleted posts

    }

    public function enregistrermodificationconcourslance(Request $request){

        $concours_lance=Concourslance::where('id',$request->id)->first();
       
        $user=Auth::user();
       
        DB::beginTransaction();
        try {
            $typeconcours_assistants=Typeconcours::where('code',"ATS")->first();
            $typeconcours_attaches_recherche=Typeconcours::where('code',"ATR")->first();
            $typeconcours_assistants_chef_clinique=Typeconcours::where('code',"ACC")->first();
            if(is_object($typeconcours_assistants)){
                $typeconcours_assistants->update([
                    'mode'=>$request->statut_assistants
                ]);
            }
            if(is_object($typeconcours_attaches_recherche)){
                $typeconcours_attaches_recherche->update([
                    'mode'=>$request->statut_attaches_recherche
                ]);
            }
            if(is_object($typeconcours_assistants_chef_clinique)){
                $typeconcours_assistants_chef_clinique->update([
                    'mode'=>$request->statut_assistants_chef_clinique
                ]);
            }
            $codegenere_concourslance=$this->genererCodeNumerique(12);

            $Concourslance_create=$concours_lance->update([
                'anneeconcours'=>$request->anneeconcours,
                'libelle'=>$request->anneeconcours,
                'description'=>ConcoursInfos::DESCRIPTION->value,
                'abreviation'=>ConcoursInfos::ABREVIATION->value,
                'typesession_id'=>$request->concours,
                
                'statut_assistants'=>$request->statut_assistants,
                'statut_assistant_chef_clinique'=>$request->statut_assistants_chef_clinique,
                'statut_attaches_recherche'=>$request->statut_attaches_recherche,
              
                'modifie_par'=>$user->nom." ".$user->prenoms,
                'modifie_le'=>now(),
                'mode'=>1,
                'user_id'=>$user->id,

                'date_lancement_concours'=>$request->date_lancement_concours,
                'date_debut_inscription'=>$request->date_debut_inscription,
                'date_fin_inscription'=>$request->date_fin_inscription,
                'site_inscription'=>$request->site_inscription,
                'date_debut_reception_dossier'=>$request->date_debut_reception_dossier,
                'date_fin_reception_dossier'=>$request->date_fin_reception_dossier,
                'site_reception_dossier'=>$request->site_reception_dossier,
                'date_debut_entretien'=>$request->date_debut_entretien,
                'date_fin_entretien'=>$request->date_fin_entretien,
                'site_entretien'=>$request->site_entretien,
                'date_debut_deliberation'=>$request->date_debut_deliberation,
                'date_fin_deliberation'=>$request->date_fin_deliberation,
                'site_deliberation'=>$request->site_deliberation,

            ]);
           
            DB::commit();
            $resultat_modification_concours_lance="SUCCES";
        } catch (\Exception $e) {
           
            DB::rollback();
            $resultat_modification_concours_lance="ECHEC";
        }

        return Redirect::route("espace.candidat.administrateur.modifierconcourslance",[$concours_lance->code])->with("resultat_modification_concours_lance", $resultat_modification_concours_lance );

    }


    public function listerconcours(Request $request){

        $user=Auth::user();
        $candidatsinscrits=User::where('mode',1)->where('role_id','!=',1)->get();
        $concours=Typeconcours::where('mode',1)->get();

        return Inertia::render('Recrutement/Espaceadministrateur/EspaceadministrateurListeconcours', [
            'currentPage'=>"PARAMETRE",
            'utilisateurConnecte'=>new UserResource($user),
            'concours'=>$concours,
            'candidatsinscrits'=>UserResource::collection($candidatsinscrits)->collection->toArray(),
            'resultat_enregistrement_modification_concours'=>$request->session()->get("resultat_enregistrement_modification_concours"),
            'resultat_suppression_concours'=>$request->session()->get("resultat_suppression_concours"),
        ]);
    }

    public function listerdomainereesao(Request $request){
        $user=Auth::user();
        $candidatsinscrits=User::where('mode',1)->where('role_id','!=',1)->get();
        $domainereesaos=Domainereesao::where('mode',1)->get();

        return Inertia::render('Recrutement/Espaceadministrateur/EspaceadministrateurListedomainereesao', [
            'currentPage'=>"PARAMETRE",
            'utilisateurConnecte'=>new UserResource($user),
            'domainereesaos'=>$domainereesaos,
            'resultat_enregistrement_modification_domainereesao'=>$request->session()->get("resultat_enregistrement_modification_domainereesao"),
            'resultat_suppression_domainereesao'=>$request->session()->get("resultat_suppression_domainereesao"),
        ]);
    }

    public function listerdiscipline(Request $request){
        $user=Auth::user();
        $candidatsinscrits=User::where('mode',1)->where('role_id','!=',1)->get();
        $disciplines=Discipline::where('mode',1)->get();

        return Inertia::render('Recrutement/Espaceadministrateur/EspaceadministrateurListediscipline', [
            'currentPage'=>"PARAMETRE",
            'utilisateurConnecte'=>new UserResource($user),
            'disciplines'=>$disciplines,
            'resultat_enregistrement_modification_discipline'=>$request->session()->get("resultat_enregistrement_modification_discipline"),
            'resultat_suppression_discipline'=>$request->session()->get("resultat_suppression_discipline"),
        ]);
    }

    public function listerspecialite(Request $request){
        $user=Auth::user();
        $candidatsinscrits=User::where('mode',1)->where('role_id','!=',1)->get();
        $specialites=Specialite::where('mode',1)->get();

        return Inertia::render('Recrutement/Espaceadministrateur/EspaceadministrateurListespecialite', [
            'currentPage'=>"PARAMETRE",
            'utilisateurConnecte'=>new UserResource($user),
            'specialites'=>$specialites,
            'resultat_enregistrement_modification_specialite'=>$request->session()->get("resultat_enregistrement_modification_specialite"),
            'resultat_suppression_specialite'=>$request->session()->get("resultat_suppression_specialite"),
        ]);
    }

    public function enregistrerconcours(Request $request){
        
        $request->validate([
            'libelle' => 'required|string|max:255',
            'code' => 'required|string|max:255',
            'typeEnvoi' => 'required|string|max:255',
        ]);

        $resultat_enregistrement_modification_concours="";
        if ($request->typeEnvoi=="modifierconcours") {
            $concours=Typeconcours::where('mode',1)->where('id',$request->idConcours)->first();
            if ($concours) {

                DB::beginTransaction();
                try {

                    $concours_update=$concours->update([
                        'libelle'=>$request->libelle,
                        'code'=>$request->code,
                        'abreviation'=>$request->code,
                        'modifie_le'=>now(),
                        'modifie_par'=>Auth::user()->nom." ".Auth::user()->prenoms
                    ]);
                
                    DB::commit();
                    $resultat_enregistrement_modification_concours="Modification de concours effectuée avec succès.";
                } catch (\Exception $e) {
                
                    DB::rollback();
                    $resultat_enregistrement_modification_concours="ECHEC";
                }

            }
        }else if($request->typeEnvoi=="ajouterconcours"){

            DB::beginTransaction();
            try {

                $concours_create=Typeconcours::create([
                    'libelle'=>$request->libelle,
                    'code'=>$request->code,
                    'abreviation'=>$request->code,
                    'cree_le'=>now(),
                    'cree_par'=>Auth::user()->nom." ".Auth::user()->prenoms,
                    'modifie_le'=>now(),
                    'modifie_par'=>Auth::user()->nom." ".Auth::user()->prenoms,
                    'mode'=>1
                ]);
                
                DB::commit();
                $resultat_enregistrement_modification_concours="Enregistrement de concours effectuée avec succès.";
            } catch (\Exception $e) {
                
                DB::rollback();
                $resultat_enregistrement_modification_concours="ECHEC";
            }

        }
      
        return Redirect::route("espace.administrateur.parametres.liste.concours")->with("resultat_enregistrement_modification_concours", $resultat_enregistrement_modification_concours );

    }

    public function supprimerconcours(Request $request){
      
        $request->validate([
            'idConcours' => 'required|string|max:255',
        ]);
        $resultat_suppression_concours="";
        $concours=Typeconcours::where('mode',1)->where('id',$request->idConcours)->first();
        DB::beginTransaction();
        try {

            if ($concours) {
                $concours_delete=$concours->delete();
            }

            DB::commit();
            $resultat_suppression_concours="Suppression du concours effectuée avec succès.";
        } catch (\Exception $e) {
                
            DB::rollback();
            $resultat_suppression_concours="ECHEC";
        }

        return Redirect::route("espace.administrateur.parametres.liste.concours")->with("resultat_suppression_concours", $resultat_suppression_concours );
      
    }

    public function enregistrerdomainereesao(Request $request){
       
        $request->validate([
            'libelle' => 'required|string|max:255',
            'code' => 'required|string|max:255',
            'typeEnvoi' => 'required|string|max:255',
        ]);

        $resultat_enregistrement_modification_domainereesao="";
        if ($request->typeEnvoi=="modifierdomainereesao") {
            $domainereesao=Domainereesao::where('mode',1)->where('id',$request->idDomainereesao)->first();
            if ($domainereesao) {

                DB::beginTransaction();
                try {

                    $domainereesao_update=$domainereesao->update([
                        'libelle'=>$request->libelle,
                        'code'=>$request->code,
                        'modifie_le'=>now(),
                        'modifie_par'=>Auth::user()->nom." ".Auth::user()->prenoms
                    ]);
                
                    DB::commit();
                    $resultat_enregistrement_modification_domainereesao="Modification de domaine REESAO effectuée avec succès.";
                } catch (\Exception $e) {
                
                    DB::rollback();
                    $resultat_enregistrement_modification_domainereesao="ECHEC";
                }

            }
        }else if($request->typeEnvoi=="ajouterdomainereesao"){

            DB::beginTransaction();
            try {

                $domainereesao_create=Domainereesao::create([
                    'libelle'=>$request->libelle,
                    'code'=>$request->code,
                    'cree_le'=>now(),
                    'cree_par'=>Auth::user()->nom." ".Auth::user()->prenoms,
                    'modifie_le'=>now(),
                    'modifie_par'=>Auth::user()->nom." ".Auth::user()->prenoms,
                    'mode'=>1
                ]);
                
                DB::commit();
                $resultat_enregistrement_modification_domainereesao="Enregistrement de domaine REESAO effectuée avec succès.";
            } catch (\Exception $e) {
                
                DB::rollback();
                $resultat_enregistrement_modification_domainereesao="ECHEC";
            }

        }
      
        return Redirect::route("espace.administrateur.parametres.liste.domaines.reesao")->with("resultat_enregistrement_modification_domainereesao", $resultat_enregistrement_modification_domainereesao );

    }

    public function supprimerdomainereesao(Request $request){
      
        $request->validate([
            'idDomainereesao' => 'required|string|max:255',
        ]);
        $resultat_suppression_domainereesao="";
        $domainereesao=Domainereesao::where('mode',1)->where('id',$request->idDomainereesao)->first();
        DB::beginTransaction();
        try {

            if ($domainereesao) {
                $domainereesao_delete=$domainereesao->delete();
            }

            DB::commit();
            $resultat_suppression_domainereesao="Suppression de domaine REESAO effectuée avec succès.";
        } catch (\Exception $e) {
                
            DB::rollback();
            $resultat_suppression_domainereesao="ECHEC";
        }

        return Redirect::route("espace.administrateur.parametres.liste.domaines.reesao")->with("resultat_suppression_domainereesao", $resultat_suppression_domainereesao );
      
    }

    public function enregistrerdiscipline(Request $request){
       
        $request->validate([
            'libelle' => 'required|string|max:255',
            'code' => 'required|string|max:255',
            'typeEnvoi' => 'required|string|max:255',
        ]);

        $resultat_enregistrement_modification_discipline="";
        if ($request->typeEnvoi=="modifierdiscipline") {
            $discipline=Discipline::where('mode',1)->where('id',$request->idDiscipline)->first();
            if ($discipline) {

                DB::beginTransaction();
                try {

                    $discipline_update=$discipline->update([
                        'libelle'=>$request->libelle,
                        'code'=>$request->code,
                        'modifie_le'=>now(),
                        'modifie_par'=>Auth::user()->nom." ".Auth::user()->prenoms
                    ]);
                
                    DB::commit();
                    $resultat_enregistrement_modification_discipline="Modification de discipline effectuée avec succès.";
                } catch (\Exception $e) {
                
                    DB::rollback();
                    $resultat_enregistrement_modification_discipline="ECHEC";
                }

            }
        }else if($request->typeEnvoi=="ajouterdiscipline"){

            DB::beginTransaction();
            try {

                $discipline_create=Discipline::create([
                    'libelle'=>$request->libelle,
                    'code'=>$request->code,
                    'cree_le'=>now(),
                    'cree_par'=>Auth::user()->nom." ".Auth::user()->prenoms,
                    'modifie_le'=>now(),
                    'modifie_par'=>Auth::user()->nom." ".Auth::user()->prenoms,
                    'mode'=>1
                ]);
                
                DB::commit();
                $resultat_enregistrement_modification_discipline="Enregistrement de discipline effectué avec succès.";
            } catch (\Exception $e) {
                
                DB::rollback();
                $resultat_enregistrement_modification_discipline="ECHEC";
            }

        }
      
        return Redirect::route("espace.administrateur.parametres.liste.discipline")->with("resultat_enregistrement_modification_discipline", $resultat_enregistrement_modification_discipline );

    }

    public function supprimerdiscipline(Request $request){
      
        $request->validate([
            'idDiscipline' => 'required|string|max:255',
        ]);
        $resultat_suppression_discipline="";
        $discipline=Discipline::where('mode',1)->where('id',$request->idDiscipline)->first();
        DB::beginTransaction();
        try {

            if ($discipline) {
                $discipline_delete=$discipline->delete();
            }

            DB::commit();
            $resultat_suppression_discipline="Suppression de discipline effectuée avec succès.";
        } catch (\Exception $e) {
                
            DB::rollback();
            $resultat_suppression_discipline="ECHEC";
        }

        return Redirect::route("espace.administrateur.parametres.liste.discipline")->with("resultat_suppression_discipline", $resultat_suppression_discipline );
      
    }

    //////*   SPECIALITE *///////////
    public function enregistrerspecialite(Request $request){
       
        $request->validate([
            'libelle' => 'required|string|max:255',
            'code' => 'required|string|max:255',
            'typeEnvoi' => 'required|string|max:255',
        ]);

        $resultat_enregistrement_modification_specialite="";
        if ($request->typeEnvoi=="modifierspecialite") {
            $specialite=Specialite::where('mode',1)->where('id',$request->idSpecialite)->first();
            if ($specialite) {

                DB::beginTransaction();
                try {

                    $specialite_update=$specialite->update([
                        'libelle'=>$request->libelle,
                        'code'=>$request->code,
                        'modifie_le'=>now(),
                        'modifie_par'=>Auth::user()->nom." ".Auth::user()->prenoms
                    ]);
                
                    DB::commit();
                    $resultat_enregistrement_modification_specialite="Modification de specialité effectuée avec succès.";
                } catch (\Exception $e) {
                
                    DB::rollback();
                    $resultat_enregistrement_modification_specialite="ECHEC";
                }

            }
        }else if($request->typeEnvoi=="ajouterspecialite"){

            DB::beginTransaction();
            try {

                $specialite_create=Specialite::create([
                    'libelle'=>$request->libelle,
                    'code'=>$request->code,
                    'cree_le'=>now(),
                    'cree_par'=>Auth::user()->nom." ".Auth::user()->prenoms,
                    'modifie_le'=>now(),
                    'modifie_par'=>Auth::user()->nom." ".Auth::user()->prenoms,
                    'mode'=>1
                ]);
                
                DB::commit();
                $resultat_enregistrement_modification_specialite="Enregistrement de specialité effectué avec succès.";
            } catch (\Exception $e) {
                
                DB::rollback();
                $resultat_enregistrement_modification_specialite="ECHEC";
            }

        }
      
        return Redirect::route("espace.administrateur.parametres.liste.specialite")->with("resultat_enregistrement_modification_specialite", $resultat_enregistrement_modification_specialite );

    }

    public function supprimerspecialite(Request $request){
      
        $request->validate([
            'idSpecialite' => 'required|string|max:255',
        ]);
        $resultat_suppression_specialite="";
        $specialite=Specialite::where('mode',1)->where('id',$request->idSpecialite)->first();
        DB::beginTransaction();
        try {

            if ($specialite) {
                $specialite_delete=$specialite->delete();
            }

            DB::commit();
            $resultat_suppression_specialite="Suppression de specialite effectuée avec succès.";
        } catch (\Exception $e) {
                
            DB::rollback();
            $resultat_suppression_specialite="ECHEC";
        }

        return Redirect::route("espace.administrateur.parametres.liste.specialite")->with("resultat_suppression_specialite", $resultat_suppression_specialite );
      
    }

}
