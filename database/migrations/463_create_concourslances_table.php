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
        Schema::create('concourslances', function (Blueprint $table) {
            $table->id();
            $table->year('anneeconcours')->nullable();
            $table->string('libelle')->nullable();
            $table->string('code')->nullable();

            $table->string('description')->nullable();
            $table->string('abreviation')->nullable();
            $table->unsignedBigInteger('typesession_id')->nullable();

            $table->integer('statut_assistants')->default(0);
            $table->unsignedBigInteger('assistant_condition_candidature_id')->nullable();
            $table->unsignedBigInteger('assistant_piece_fournir_id')->nullable();
            
            $table->integer('statut_attaches_recherche')->default(0);
            $table->unsignedBigInteger('attache_recherche_condition_candidature_id')->nullable();
            $table->unsignedBigInteger('attache_recherche_piece_fournir_id')->nullable();

            $table->integer('statut_assistant_chef_clinique')->default(0);
            $table->unsignedBigInteger('assistant_chef_clinique_condition_candidature_id')->nullable();
            $table->unsignedBigInteger('assistant_chef_clinique_piece_fournir_id')->nullable();

            $table->unsignedBigInteger('communique_periode_entretien_id')->nullable();
            $table->unsignedBigInteger('liste_ue_fondamentale_assistant_id')->nullable();
            $table->unsignedBigInteger('liste_ue_fondamentale_attaches_recherche_id')->nullable();
            $table->unsignedBigInteger('liste_ue_fondamentale_assistants_chef_clinique_id')->nullable();
            $table->unsignedBigInteger('guide_notation_entretien1_id')->nullable();
            $table->unsignedBigInteger('guide_notation_entretien2_id')->nullable();
            $table->unsignedBigInteger('autre_document1_id')->nullable();
            $table->unsignedBigInteger('autre_document2_id')->nullable();
            $table->unsignedBigInteger('premiere_phase_id')->nullable();
            $table->unsignedBigInteger('deuxieme_phase_id')->nullable();
            $table->unsignedBigInteger('troisieme_phase_id')->nullable();
            $table->unsignedBigInteger('procedure_inscription_id')->nullable();
            
            $table->timestamp('date_lancement_concours')->nullable();

            $table->timestamp('date_debut_inscription')->nullable();
            $table->timestamp('date_fin_inscription')->nullable();
            $table->string('site_inscription')->nullable();

            $table->timestamp('date_debut_reception_dossier')->nullable();
            $table->timestamp('date_fin_reception_dossier')->nullable();
            $table->string('site_reception_dossier')->nullable();

            $table->timestamp('date_debut_entretien')->nullable();
            $table->timestamp('date_fin_entretien')->nullable();
            $table->string('site_entretien')->nullable();

            $table->timestamp('date_debut_deliberation')->nullable();
            $table->timestamp('date_fin_deliberation')->nullable();
            $table->string('site_deliberation')->nullable();

            $table->string('cree_par')->nullable();
            $table->timestamp('cree_le')->nullable();
            $table->string('modifie_par')->nullable();
            $table->timestamp('modifie_le')->nullable();
            $table->smallInteger('mode')->nullable();
            $table->smallInteger('is_active')->default(0);
            $table->unsignedBigInteger('user_id')->nullable();
          
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('concourslances');
    }
};
