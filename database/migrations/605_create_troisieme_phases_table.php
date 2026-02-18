<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('troisieme_phases', function (Blueprint $table) {
            $table->softDeletes();
            $table->id();
            $table->string('libelle')->nullable();
            $table->string('lieu')->nullable();
            $table->string('code')->nullable();
            $table->timestamp('date_debut')->nullable();
            $table->timestamp('date_fin')->nullable();
            $table->string('cree_par')->nullable();
            $table->timestamp('cree_le')->nullable();
            $table->string('modifie_par')->nullable();
            $table->timestamp('modifie_le')->nullable();
            $table->smallInteger('mode')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('troisieme_phases', function (Blueprint $table) {  
            $table->dropSoftDeletes();  
        });
        Schema::dropIfExists('troisieme_phases');
    }
};
