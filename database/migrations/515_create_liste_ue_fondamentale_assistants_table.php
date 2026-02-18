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
        Schema::create('liste_ue_fondamentale_assistants', function (Blueprint $table) {
            $table->softDeletes();
            $table->id();
            $table->string('filename')->nullable();
            $table->string('extension')->nullable();
            $table->string('libelle')->nullable();
            $table->string('code')->nullable();
            $table->string('url')->nullable();
            $table->string('path')->nullable();
            $table->string('thumb_url')->nullable();
            $table->string('thumb_path')->nullable();
            $table->string('nom_personalise')->nullable();
            $table->double('taille')->default(0);
            $table->string('cree_par')->nullable();
            $table->timestamp('cree_le')->nullable();
            $table->string('modifie_par')->nullable();
            $table->timestamp('modifie_le')->nullable();
            $table->smallInteger('mode')->nullable();
            $table->unsignedBigInteger('user_id')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('communique_perioliste_ue_fondamentale_assistantsde_entretiens', function (Blueprint $table) {  
            $table->dropSoftDeletes();  
        }); 
        Schema::dropIfExists('communique_perioliste_ue_fondamentale_assistantsde_entretiens');
    }
};
