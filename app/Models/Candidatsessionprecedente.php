<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Candidatsessionprecedente extends Model
{
    
    use HasFactory;
    public $timestamps = false;

    protected $fillable = [
        'id','nom','prenoms','email','password','telephone','sexe','code','lieuresidence','datenaissance',
        'lieunaissance','nationalite','numeropiece','datenominationemploiactuel','matricule','ministereinstitutiondorigine',
        'diplome','dateobtentiondiplome','themesoutenance','ecoledelivrediplome','nombrepublication','handicap',
        'affirmationpostulation','affirmationcandidaturevalidee','numeroinscriptionsessionprecedente','codestatut',
        'statut','role_id','paysresidence_id','naturepieceidentite_id','situationmatrimoniale_id','typerecrutement_id',
        'emploi_id','paysobtentiondiplome_id','typeconcours_id','domainereesao_id','discipline_id',
        'specialite_id'
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
    ];

}
