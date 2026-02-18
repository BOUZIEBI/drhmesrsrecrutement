<?php

namespace App\Http\Services;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Candidat;
use App\Models\Concourslance;
use App\Models\Sessionrecrutement;
use DB;
//use Illuminate\Http\Resources\Json\JsonResource;
 
class GenerationmatriculeService {
 
  /**
   * L'objet unique GenerationmatriculeService
   *
   * @var GenerationmatriculeService
   * @access private
   * @static
   */
   private static $_instance = null;
 
   /**
    * Le matricule
    *
    * @var string
    * @access private
    */
   private $_codecandidat='';
   private $_matriculecandidat='';
 
 
   /**
    * Représentation chainée de l'objet
    *
    * @param void
    * @return string
    */
   public function __toString() {
        $candidat=Candidat::where('mode',1)->orderBy('cree_le','DESC')->first();
      
        return $this->getCodecandidat();
   }

   /**
    * Le numero d'ordre du dernier candidat
    *
    * @param void
    * @return string
    */
   public function __numerodordre() {
        $candidat=Candidat::where('mode',1)->orderBy('cree_le','DESC')->first();
        //return $this->getCodecandidat();
   }
 
   /**
    * Constructeur de la classe
    *
    * @param string $code du candidat
    * @return void
    * @access private
    */
   private function __construct(array $userData) {
     //$this->_codecandidat = $codecandidat;
   }
 
   /**
    * Méthode qui crée l'unique instance de la classe
    * si elle n'existe pas encore puis la retourne.
    *
    * @param string $codecandidat
    * @return GenerationmatriculeService
    */
    public static function getInstance(array $userData) {
        $ordre=0;
        $resultat_sauvegarde=null;
        if(is_null(self::$_instance)) {
            
            self::$_instance = new GenerationmatriculeService($userData);
            $utilisateur=User::where('mode',1)->where('role_id',1)->orderBy('cree_le','DESC')->first();

            if($utilisateur){
              $ordre=$utilisateur->ordre+1;
            }else{
              $ordre=1;
            }
           
            $numerocandidat="";
            $nombrezerochaine="";
            $prefixmatricule="";
            $concoursrecemmentlance=Concourslance::where('mode',1)->where('is_active',1)->orderBy('cree_le','DESC')->first();

            if ($concoursrecemmentlance) {
              $prefixmatricule=$concoursrecemmentlance->abreviation.substr($concoursrecemmentlance->anneeconcours,2,strlen($concoursrecemmentlance->anneeconcours))."".$concoursrecemmentlance->typesession->code."-";
            }
                
            if(1<=$ordre && $ordre<10){
              $nombrezerochaine="00000";
            }else if(10<=$ordre && $ordre<99){
              $nombrezerochaine="0000";
            }else if(99<=$ordre && $ordre<999){
              $nombrezerochaine="000";
            }else if(999<=$ordre && $ordre<9999){
              $nombrezerochaine="00";
            }else if(9999<=$ordre && $ordre<99999){
              $nombrezerochaine="0";
            }else if(99999<=$ordre && $ordre<999999){
              $nombrezerochaine="";
            }
            $numerocandidat= $prefixmatricule.$nombrezerochaine.$ordre;

            $user=null;
            DB::beginTransaction();

            try {
              
              $user=User::create([
                'nom' => $userData['nom'],
                'prenoms' => $userData['prenoms'],
                'email' => $userData['email'],
                'sexe' => $userData['sexe'],
                'code'=> $userData['code'],
                'ordre'=>$ordre,
                'paysresidence_id' => $userData['paysresidence_id'],
                'lieuresidence' => $userData['lieuresidence'],
                'datenaissance' => $userData['datenaissance'],
                'lieunaissance' => $userData['lieunaissance'],
                'nationalite_id' => $userData['nationalite_id'],
                'naturepieceidentite' => $userData['naturepieceidentite'],
                'numeropiece' => $userData['numeropiece'],
                'telephone' => $userData['telephone'],
                'datenominationemploiactuel' => $userData['datenominationemploiactuel'],
                'numeroinscriptionsessionprecedente'=> $userData['numeroinscriptionsessionprecedente'],
                'matricule' =>$userData['matricule'],
                'numerocandidat' =>$numerocandidat,
                'ministereinstitutiondorigine' => $userData['ministereinstitutiondorigine'],
                'paysobtentiondiplome' => $userData['paysobtentiondiplome'],
                'dateobtentiondiplome' => $userData['dateobtentiondiplome'],
                'datenominationemploiactuel' => $userData['datenominationemploiactuel'],
                'themesoutenance' => $userData['themesoutenance'],
                'ecoledelivrediplome' => $userData['ecoledelivrediplome'],
                'nombrepublication' => $userData['nombrepublication'],
                'affirmationhandicap' => $userData['affirmationhandicap'],
                'affirmationcandidaturevalidee'=> $userData['affirmationcandidaturevalidee'],
                'affirmationpostulation' => $userData['affirmationpostulation'],
                'password' => $userData['password'],
                'etapeinscription'=> 'preinscrit',
                'code_activation'=> $userData['code_activation'],
                'cree_le'=>now(),
                "modifie_le"=>now(),
                "cree_par"=>null,
                "modifie_par"=>null,
                'role_id'=>1,
                'statut'=>1,
                'is_active'=>1,
                'codestatut'=>"PREINSCRIPTION",
                'naturepieceidentite_id'=> $userData['naturepieceidentite_id'],
                'situationmatrimoniale_id'=> $userData['situationmatrimoniale_id'],
                'typerecrutement_id'=> $userData['typerecrutement_id'],
                'emploi_id'=> $userData['emploi_id'],
                'paysobtentiondiplome_id'=> $userData['paysobtentiondiplome_id'],
                'handicap_id' => $userData['handicap_id'],
                'typeconcours_id'=> $userData['typeconcours_id'],
                'domainereesao_id'=> $userData['typeconcours_id'],
                'discipline_id'=> $userData['discipline_id'],
                'specialite_id'=> $userData['specialite_id'],
                'session_id'=> $userData['session_id'],
                'inscription_id'=> $userData['inscription_id'],
                'candidat_id'=>$userData['candidat_id'],
                'typediplome_id'=>$userData['typediplome_id'],
                'grade_id'=> $userData['grade_id'],
                'statutcandidature_id'=>1,
                'mode'=>1,
              ]);
              DB::commit();
             
          } catch (\Exception $e) {
              DB::rollback();
          }
          
          if (is_object($user)) {
            $resultat_sauvegarde=$user->id;
          }else{
            $resultat_sauvegarde=null;
          }
              
        }
        return $resultat_sauvegarde;
    }
 
  /**
   * Retourne le code du candidat
   *
   * @return string
   */
  public function getCodecandidat() {
    return $this->_codecandidat;  
  }

  public function genererMatricule($ordre)
  {
     return $this->_codecandidat;  
    
  }

}
 
?>