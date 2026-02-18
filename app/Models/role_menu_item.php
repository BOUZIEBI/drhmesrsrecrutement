<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class role_menu_item extends Model
{
    use HasFactory;
    public $timestamps = false;

    protected $fillable = [
        'id','role_id','menu_item_id',
    ];

}
