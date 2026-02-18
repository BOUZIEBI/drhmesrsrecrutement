<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Photocandidat extends Model
{
    
    use HasFactory;
    public $timestamps = false;

    protected $fillable = [
        'id','filename','extension','url','path','thumb_url','thumb_path',
        'taille','cree_par','cree_le','modifie_par','modifie_le','code',
        'mode','user_id','nom_personalise'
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
