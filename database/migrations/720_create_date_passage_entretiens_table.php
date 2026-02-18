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
        Schema::create('date_passage_entretiens', function (Blueprint $table) {
            $table->id();
            $table->string('libelle')->nullable();
            $table->string('code')->nullable();
            $table->string('abreviation')->nullable();
            $table->integer('ordre_entretien')->nullable();
            $table->timestamp('date_passage')->nullable();
            $table->string('cree_par')->nullable();
            $table->timestamp('cree_le')->nullable();
            $table->string('modifie_par')->nullable();
            $table->timestamp('modifie_le')->nullable();
            $table->smallInteger('mode')->nullable();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('date_passage_entretiens', function (Blueprint $table) {  
            $table->dropSoftDeletes();  
        }); 
        Schema::dropIfExists('date_passage_entretiens');
    }
};
