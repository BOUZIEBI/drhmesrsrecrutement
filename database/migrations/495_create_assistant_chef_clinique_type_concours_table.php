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
        Schema::create('assistant_chef_clinique_type_concours', function (Blueprint $table) {
            $table->softDeletes(); // This adds a nullable deleted_at column 
            $table->id();
            $table->string('filename_condition_candidature')->nullable();
            $table->string('extension_condition_candidature')->nullable();
            $table->string('libelle_condition_candidature')->nullable();
            $table->string('code_condition_candidature')->nullable();
            $table->string('url_condition_candidature')->nullable();
            $table->string('path_condition_candidature')->nullable();
            $table->string('thumb_url_condition_candidature')->nullable();
            $table->string('thumb_path_condition_candidature')->nullable();
            $table->string('nom_personalise_condition_candidature')->nullable();
            $table->double('taille_condition_candidature')->default(0);

            $table->string('filename_piece_fournir')->nullable();
            $table->string('extension_piece_fournir')->nullable();
            $table->string('libelle_piece_fournir')->nullable();
            $table->string('code_piece_fournir')->nullable();
            $table->string('url_piece_fournir')->nullable();
            $table->string('path_piece_fournir')->nullable();
            $table->string('thumb_url_piece_fournir')->nullable();
            $table->string('thumb_path_piece_fournir')->nullable();
            $table->string('nom_personalise_piece_fournir')->nullable();
            $table->double('taille_piece_fournir')->default(0);

            $table->string('cree_par')->nullable();
            $table->timestamp('cree_le')->nullable();
            $table->string('modifie_par')->nullable();
            $table->timestamp('modifie_le')->nullable();
            $table->smallInteger('mode')->nullable();
            $table->smallInteger('statut')->default(0);
            $table->unsignedBigInteger('user_id')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        
        Schema::table('assistant_chef_clinique_type_concours', function (Blueprint $table) {  
            $table->dropSoftDeletes();  
        }); 
        Schema::dropIfExists('assistant_chef_clinique_type_concours');
    }
};
