<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Assistant_chef_clinique_type_concours extends Model
{
    
    use HasFactory;
    //use SoftDeletes;
    public $timestamps = false;

    protected $fillable = [
        'id','filename_condition_candidature','extension_condition_candidature','libelle_condition_candidature',
        'code_condition_candidature','url_condition_candidature','path_condition_candidature','thumb_url_condition_candidature',
        'thumb_path_condition_candidature','nom_personalise_condition_candidature','taille_condition_candidature','filename_piece_fournir',
        'extension_piece_fournir','libelle_piece_fournir','code_piece_fournir',
        'url_piece_fournir','path_piece_fournir','thumb_url_piece_fournir','thumb_path_piece_fournir',
        'nom_personalise_piece_fournir','taille_piece_fournir','cree_par','cree_le','modifie_par','modifie_le','mode','user_id','statut',
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
    ];

    public function utilisateur()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

}
