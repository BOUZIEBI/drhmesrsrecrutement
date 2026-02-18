<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Postulation extends Model
{
    
    use HasFactory;
    public $timestamps = false;

    protected $fillable = [
        'id','code','ordre','cree_par','cree_le','modifie_par','modifie_le',
        'mode','user_id','typeconcours_id','domainereesao_id','discipline_id',
        'specialite_id','session_id','inscription_id','etatpaiement','messagerejet',
        'telephone_paiement','codepaiement','payspaiement_id','moyenpaiement_id','montantpaye',
        'datevalidationcontroleur','datevalidationadministrateur','datereinitialisationcontroleur','datereinitialisationadministrateur','daterejetcontroleur','daterejetadministrateur',
        'validercontroleur_id','valideradministrateur_id','reinitialisercontroleur_id','reinitialiseradministrateur_id','rejetcontroleur_id','rejetadministrateur_id','statutcandidature_id'
    
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
    ];

    public function statutcandidature(){
        return $this->belongsTo(Statutcandidature::class, 'statutcandidature_id');
    }
    public function validercontroleur()
    {
        return $this->belongsTo(User::class, 'validercontroleur_id');
    }
    public function valideradministrateur()
    {
        return $this->belongsTo(User::class, 'valideradministrateur_id');
    }
    public function reinitialisercontroleur()
    {
        return $this->belongsTo(User::class, 'reinitialisercontroleur_id');
    }
    public function reinitialiseradministrateur()
    {
        return $this->belongsTo(User::class, 'reinitialiseradministrateur_id');
    }
    public function rejetcontroleur()
    {
        return $this->belongsTo(User::class, 'rejetcontroleur_id');
    }
    public function rejetadministrateur()
    {
        return $this->belongsTo(User::class, 'rejetadministrateur_id');
    }

    public function payspaiement()
    {
        return $this->belongsTo(Pays::class, 'payspaiement_id');
    }
    public function moyenpaiement()
    {
        return $this->belongsTo(Moyenpaiement::class, 'moyenpaiement_id');
    }

    public function utilisateur()
    {
        return $this->belongsTo(User::class, 'user_id');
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

    public function inscription()
    {
        return $this->belongsTo(Inscription::class, 'inscription_id');
    }
   
}
