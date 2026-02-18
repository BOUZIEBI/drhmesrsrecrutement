<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title>DrhmesrsRecrutement</title>

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,600&display=swap" rel="stylesheet" />
        <script src="https://cdn.tailwindcss.com"></script>
    
        <style>
            body { font-family: 'Inter', sans-serif; }
            .bande-couleur-green{
                background-color:green;
                height:30px;
                width:100%
            }
            .image-mesrs-drh-armoiries-republique{
                display:flex;
                flex-direction: row;
                align-items: center;
                justify-content: space-between;
                margin-top:30px;
            }
            .logo-mesrs-drh{
                margin-left:20px
            }
            .logo-armoiries-republique{
                margin-left:220px
            }
            .libelle-concours-fiche{
                border : 7px solid #000000;
                background-color:#90EE90;
                margin-top:20px;
                border-radius:4px;
            }
            .titre-moyen-h3{
                font-size:1rem;
                text:black;
                text-align:center;
                margin-top:20px;
            }
            .titre-moyen-bottom{
                margin-top:-24px
            }
            .fiche-inscription-h1{
                font-size:1.4rem;
                text:black;
                text-align:center;
                margin-top:-15px;
                margin-bottom:20px;
            }
            .informations-candidat{
                margin-top:10px;
                margin-bottom:20px;
                width:100%;
            }
            .informations-candidat .titre-informations-personnelles-candidat h2{
                background-color:gray;
                color:black;
                padding:4px;
                border-radius:2px;
                font-size:1rem;
            }
            .informations-relatives-concours .titre-informations-relatives-concours {
                margin-bottom:20px;
            }
            .informations-relatives-concours .titre-informations-relatives-concours h2{
                background-color:gray;
                color:black;
                padding:4px;
                border-radius:2px;
                font-size:1rem;
            }
             .informations-relatives-entretien .titre-informations-relatives-entretien {
                margin-top:-10px;
            }
            .informations-relatives-entretien .titre-informations-relatives-entretien h2{
                background-color:gray;
                color:black;
                padding:4px;
                border-radius:2px;
                font-size:1rem;
            }
            .informations-relatives-concours .informations-relatives-concours-block-1 section p{
                margin-top:-10px;
            }
            .informations-candidat-block-1 {
              width:55%;
              margin-top:-10px;
            }
            .informations-candidat-block-2{
               position:absolute;
               top:260px;
               right:0px;
               width:45%;
            }
            .informations-candidat-block-1 span{
                font-size:12px!important;
                font-weight:bolder;
            }
            .informations-candidat-block-1 section .padding-bottom{
                margin-bottom:20px
            }
            .informations-relatives-concours-block-1 span{
                font-size:12px!important;
                font-weight:bolder;
                margin-bottom:0px!important
            }
            .informations-candidat-block-2 .image-utilisateur-section{
                text-align:right;
            }

            .informations-relatives-candidat, .informations-relatives-concours{
                margin-top:20px;
                padding:0px!important;
            }
           
        
        </style>
    </head>
    <body class="antialiased">
         @php
            use Carbon\Carbon;
            $today_date = Carbon::now()->format('d-m-Y H:i:s ');
        @endphp
        <div class="relative min-h-screen ">
           
            <div class=" ">
                
                <div class="mt-0">
                   
                    <div class="bg-white p-6">
                        
                        <div class=" image-mesrs-drh-armoiries-republique  ">
                            <img class="logo-mesrs-drh" src="{{ $logomesrsdrh }}" style="width:230px; height: 80px;">
                            <img class="logo-armoiries-republique" src="{{ $photoarmoiriesrepublique }}" style="width:200px; height: 80px; ">
                        </div>
                        <div class=" libelle-concours-fiche ">
                            <h3 class=" titre-moyen-h3 " > CONVOCATION - CONCOURS DE RECRUTEMENT {{ $concourslance->typesession->code=="SC" ? "SESSION COMPLEMENTAIRE ": " SESSION " }} {{ $concourslance->anneeconcours }} </h3>
                        </div>
                        
                        <section class=" informations-candidat ">
                            <section class="titre-informations-personnelles-candidat">
                                <h2>Informations personnelles du candidat</h2>
                            </section>
                            <section class=" informations-candidat-block-1 " >
                                
                                <section>
                                    <p class="padding-bottom"> Numéro d'inscription : <span>{{ $utilisateur->numerocandidat }}</span> </p>
                                    <p class="padding-bottom"> Nom et prénoms :  <span> {{ $utilisateur->nom." ".$utilisateur->prenoms }} </span> </p>
                                    <p> Date et lieu de Naissance : <span> {{$utilisateur->datenaissance ? date('d-m-Y',strtotime($utilisateur->datenaissance)) : "" }} à {{ $utilisateur->lieunaissance }}</span> </p>
                                </section>
                            </section>
                            <section>
                                <section class=" informations-candidat-block-2 " >
                                    <section class=" image-utilisateur-section ">
                                        <img class="image-utilisateur" src="{{ $imageutilisateur }}" style="width:120px; height: 120px; ">
                                    </section>
                                </section>
                               
                            </section>
                            
                        </section>

                        <section class=" informations-relatives-concours ">
                            <section class="titre-informations-relatives-concours">
                                <h2>Informations relatives au concours</h2>
                            </section>
                             <section class=" informations-relatives-concours-block-1 " >
                                <section>
                                    <p class=" " > Type de Concours : <span> {{ $postulation->typeconcours?$postulation->typeconcours->libelle:"" }} </span> <p>
                                    <p class=" " > Domaine REESAO : <span> {{ $postulation->domainereesao?$postulation->domainereesao->libelle:"" }} </span> <p>
                                    <p class=" " > Discipline : <span> {{ $postulation->discipline?$postulation->discipline->libelle:"" }} </span> <p>
                                    <p class=" " > Specialité : <span> {{ $postulation->specialite?$postulation->specialite->libelle:"" }} </span> <p>
                            
                                </section>
                            </section>
                        </section>
                        <section class=" informations-relatives-entretien ">
                           <section class="titre-informations-relatives-entretien">
                                <h2>Informations relatives aux epreuves orales</h2>
                            </section>
                        </section>


                    </div>
                   

                </div>

            </div>
        </div>
    </body>
</html>
