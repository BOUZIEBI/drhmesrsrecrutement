<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Notifications\ResetPasswordNotification;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;
    use SoftDeletes; 
    
    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    use HasFactory;
    public $timestamps = false;

    protected $fillable = [
        'id','nom','prenoms','email','password','telephone','sexe','code','lieuresidence','datenaissance',
        'lieunaissance','numeropiece','datenominationemploiactuel','matricule','numerocandidat','ministereinstitutiondorigine',
        'diplome','dateobtentiondiplome','themesoutenance','ecoledelivrediplome','nombrepublication',
        'affirmationpostulation','affirmationcandidaturevalidee','numeroinscriptionsessionprecedente','codestatut',
        'statut','role_id','paysresidence_id','naturepieceidentite_id','situationmatrimoniale_id','typerecrutement_id',
        'emploi_id','paysobtentiondiplome_id','typeconcours_id','domainereesao_id','discipline_id','inscription_id','candidat_id',
        'specialite_id','ordre','mode','cree_le','cree_par','modifie_le','modifie_par','is_active','nationalite_id',
        'typediplome_id','statutcandidature_id','messagerejet','handicap_id','deleted_at','grade_id',
        'datevalidationcontroleur','datevalidationadministrateur','datereinitialisationcontroleur','datereinitialisationadministrateur','daterejetcontroleur','daterejetadministrateur',
        'validercontroleur_id','valideradministrateur_id','reinitialisercontroleur_id','reinitialiseradministrateur_id','rejetcontroleur_id','rejetadministrateur_id',
    
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
    ];


    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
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
    public function nationalitecandidat()
    {
        return $this->belongsTo(Nationalite::class, 'nationalite_id');
    } 
    public function handicapuser()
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
    
    
    public function inscription()
    {
        return $this->belongsTo(Inscription::class, 'inscription_id');
    }

    public function inscriptionactive()
    {
        return $this->inscription()->withAttributes(['is_active' => 1]);
    }


    public function photocandidat()
    {
        return $this->hasOne(Photocandidat::class, 'user_id');
    }

    public function demandemanuscritecandidature()
    {
        return $this->hasOne(Demandemanuscritecandidature::class, 'user_id');
    }

    public function extraitactenaissance()
    {
        return $this->hasOne(Extraitactenaissance::class, 'user_id');
    }

    public function certificatnationalite()
    {
        return $this->hasOne(Certificatnationalite::class, 'user_id');
    }

    public function cartecmu()
    {
        return $this->hasOne(Cartecmu::class, 'user_id');
    }

    public function acteindividualite()
    {
        return $this->hasOne(Acteindividualite::class, 'user_id');
    }

    public function casierjudiciaire()
    {
        return $this->hasOne(Casierjudiciaire::class, 'user_id');
    }

    public function certificatdenonbegaiement()
    {
        return $this->hasOne(Certificatdenonbegaiement::class, 'user_id');
    }

    public function curriculumvitae()
    {
        return $this->hasOne(Curriculumvitae::class, 'user_id');
    }

    public function photocopielegalisebac()
    {
        return $this->hasOne(Photocopielegalisebac::class, 'user_id');
    }

    public function photocopielegalisediplomepostbac()
    {
        return $this->hasOne(Photocopielegalisediplome_post_bac::class, 'user_id');
    }

    public function attestationequivalencediplomeobtenuetranger()
    {
        return $this->hasOne(Attestationequivalence_diplome_obtenu_etranger::class, 'user_id');
    }

    public function attestationhomologationdiplomeobtenuetablissementprive()
    {
        return $this->hasOne(Attestation_homogation_diplome_obtenu_etablissementprive::class, 'user_id');
    }
    
    public function photocopiecni()
    {
        return $this->hasOne(Photocopie_cni::class, 'user_id');
    }

    public function extraitactemariage()
    {
        return $this->hasOne(Extrait_acte_mariage::class, 'user_id');
    }

    public function exemplairethese()
    {
        return $this->hasOne(Exemplaire_these::class, 'user_id');
    }

    public function resumeenfrancais()
    {
        return $this->hasOne(Resume_en_francais::class, 'user_id');
    }

    public function copiechaquepublicationscientifique()
    {
        return $this->hasOne(Copie_chaque_publication_scientifique::class, 'user_id');
    }

    public function titretravaux()
    {
        return $this->hasOne(Titre_travaux::class, 'user_id');
    }

    public function typediplome(){
        return $this->belongsTo(Typediplome::class, 'typediplome_id');
    }
    
    public function statutcandidature(){
        return $this->belongsTo(Statutcandidature::class, 'statutcandidature_id');
    }

    public function sendPasswordResetNotification($token)
    {
        $this->notify(new ResetPasswordNotification($token));
    }

}
