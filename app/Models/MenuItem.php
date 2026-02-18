<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class MenuItem extends Model
{

    use HasFactory;
    public $timestamps = false;

    protected $fillable = [
        'id','libelle','code','path','cree_par','cree_le','modifie_par','modifie_le','mode',
        'groupe_item_id',
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
    ];

    public function groupeitem()
    {
        return $this->belongsTo(Groupe_item::class, 'groupe_item_id');
    }

}
