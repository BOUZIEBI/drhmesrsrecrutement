<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Paysuemoa extends Model
{
    
    use HasFactory;
    public $timestamps = false;

    protected $fillable = [
        'id','libelle','code','indicatiftelephonique','cree_par','cree_le','modifie_par','modifie_le','mode','paysresidence_id'
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
    ];

    public function paysresidence()
    {
        return $this->belongsTo(Pays::class, 'paysresidence_id');
    }

    public function moyenpaiements()
    {
        return $this->belongsToMany(Moyenpaiement::class, 'paysuemoa_moyenpaiements', 'paysuemoa_id','moyenpaiement_id');
    }

}
