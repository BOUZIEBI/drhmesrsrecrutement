<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Candidat extends Model
{
    
    use HasFactory;
    public $timestamps = false;

    protected $fillable = [
        'id','nom','prenoms','email','password','telephone','sexe','code','lieuresidence','datenaissance',
        'lieunaissance','nationalite_id','numeropiece','datenominationemploiactuel','matricule','numerocandidat','ministereinstitutiondorigine',
        'dateobtentiondiplome','themesoutenance','ecoledelivrediplome','nombrepublication','handicap_id',
        'affirmationpostulation','affirmationcandidaturevalidee','affirmationhandicap','numeroinscriptionsessionprecedente','codestatut',
        'statut','role_id','paysresidence_id','naturepieceidentite_id','situationmatrimoniale_id','typerecrutement_id',
        'emploi_id','paysobtentiondiplome_id','typeconcours_id','domainereesao_id','discipline_id','mode','grade_id',
        'specialite_id','etapeinscription','code_activation','expires_at','cree_le','modifie_le','cree_par','modifie_par','typediplome_id','statutcandidature_id'
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
    ];

    public function role()
    {
        return $this->belongsTo(Role::class, 'role_id');
    }
    
    public function paysresidence()
    {
        return $this->belongsTo(Pays::class, 'paysresidence_id');
    }
    public function naturepieceidentite()
    {
        return $this->belongsTo(Naturepieceidentite::class, 'naturepieceidentite_id');
    }

    public function situationmatrimoniale()
    {
        return $this->belongsTo(Situationmatrimoniale::class, 'situationmatrimoniale_id');
    }
    public function typerecrutement()
    {
        return $this->belongsTo(Typerecrutement::class, 'typerecrutement_id');
    }
    public function emploi()
    {
        return $this->belongsTo(Emploi::class, 'emploi_id');
    } 
    public function grade()
    {
        return $this->belongsTo(Grade::class, 'grade_id');
    }
    public function paysobtentiondiplome()
    {
        return $this->belongsTo(Pays::class, 'paysobtentiondiplome_id');
    } 
    public function nationalite()
    {
        return $this->belongsTo(Nationalite::class, 'nationalite_id');
    } 
    public function handicap()
    {
        return $this->belongsTo(Handicap::class, 'handicap_id');
    } 
    public function typeconcours()
    {
        return $this->belongsTo(Typeconcours::class, 'typeconcours_id');
    }   
    public function domainereesao()
    {
        return $this->belongsTo(Domainereesao::class, 'domainereesao_id');
    }    
    public function discipline()
    {
        return $this->belongsTo(Discipline::class, 'discipline_id');
    }    
    public function specialite()
    {
        return $this->belongsTo(Specialite::class, 'specialite_id');
    }   
    public function sessionrecrutement()
    {
        return $this->belongsTo(Sessionrecrutement::class, 'session_id');
    }     

    public function typediplome(){
        return $this->belongsTo(Typediplome::class, 'typediplome_id');
    }
    
}
