<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Liste_ue_fondamentale_assistants_chef_clinique extends Model
{
    
    use HasFactory;
    use SoftDeletes; 
    public $timestamps = false;

    protected $fillable = [
        'id','filename','extension','libelle','code','url','path','thumb_url',
        'thumb_path','nom_personalise','taille','cree_par','cree_le','modifie_par',
        'modifie_le','mode','user_id','deleted_at'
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
