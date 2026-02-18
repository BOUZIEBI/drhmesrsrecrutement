<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Demandemanuscritecandidature extends Model
{
    
    use HasFactory;
    use SoftDeletes;
    public $timestamps = false;

    protected $fillable = [
        'id','filename','extension','url','path','thumb_url','thumb_path','code','deleted_at',
        'taille','cree_par','cree_le','modifie_par','modifie_le','mode','user_id','nom_personalise'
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
