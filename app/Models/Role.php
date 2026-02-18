<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Role extends Model
{
    use HasFactory;
    public $timestamps = false;

    protected $fillable = [
        'id','libelle','code','cree_par','cree_le','modifie_par','modifie_le','mode',
    ];

    protected $casts = [
        'cree_le' => 'datetime',
        'modifie_le' => 'datetime',
    ];

    public function menuitems_tampon()
    {
        return $this->belongsToMany(MenuItem::class, 'role_menu_items', 'role_id','menu_item_id');
    }

    public function menuitems()
    {
        return $this->menuitems_tampon()->orderBy('menu_item_id', 'ASC');
    }

}
