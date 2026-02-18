<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Paiementpostulation extends Model
{
    
    use SoftDeletes; 
    public $timestamps = false;

    protected $fillable = [
        'id','description','telephone_paiement','code','cree_par','cree_le','modifie_par',
        'modifie_le','date_paiement','mode','is_active','statut','payspaiement_id','moyenpaiement_id',
        'user_id','informationpaiement_id','montantpaye','deleted_at',
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
        'date_paiement' => 'datetime',
    ];

    public function payspaiement()
    {
        return $this->belongsTo(Pays::class, 'payspaiement_id');
    }

    public function moyenpaiement()
    {
        return $this->belongsTo(Moyenpaiement::class, 'moyenpaiement_id');
    }

    public function postulant()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function informationpaiement()
    {
        return $this->belongsTo(Informationpaiement::class, 'informationpaiement_id');
    }

}
