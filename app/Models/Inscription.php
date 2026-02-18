<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Inscription extends Model
{
    
    use HasFactory;
    public $timestamps = false;

    protected $fillable = [
        'id','telephone_paiement','code','codecandidat','cree_par','cree_le',
        'modifie_par','modifie_le','mode','payspaiement_id','moyenpaiement_id',
        'is_active','montantpaye','user_id'
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
    ];

    public function moyenpaiement()
    {
        return $this->belongsTo(Moyenpaiement::class, 'moyenpaiement_id');
    }

    public function utilisateur()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function postulation()
    {
        return $this->belongsTo(Postulation::class, 'postulation_id');
    }

    public function postulations()
    {
        return $this->hasMany(Postulation::class, 'inscription_id');
    }

}
