<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Attestation_homogation_diplome_obtenu_etablissementprive extends Model
{
    
    use HasFactory;
    use SoftDeletes;
    public $timestamps = false;

    protected $fillable = [
        'id','filename','extension','url','path','thumb_url','thumb_path',
        'taille','cree_par','cree_le','modifie_par','modifie_le',
        'mode','user_id','code','nom_personalise','deleted_at'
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
