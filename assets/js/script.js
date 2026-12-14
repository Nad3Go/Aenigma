/** 
 * @author Félix Martin
 * @version 2026-11-10
 * 1J1 - Volet 1 (Ænigma) 
*/
                                                                // Ænigma //

                                        // CONTEXTE & SIZE //

const oCanvas = document.querySelector("canvas");
const oContexte = oCanvas.getContext("2d");
oCanvas.width = oCanvas.clientWidth;
oCanvas.height = oCanvas.clientHeight

                                        // VARIABLES GLOBALES //

                            // CONSTANTES

const sImgFile = "assets/media/img/", sSfxFile = "assets/media/audio/sfx/", sMusicFile = "assets/media/audio/music/"
const sFontCourierXL = "100px Courier New"
const sFontCourierL = "50px Courier New", sFontTimesL = "50px Times New Roman";
const sFontCourierM = "37px Courier New", sFontTimesM = "37px Times New Roman";
const sFontCourierS = "25px Courier New", sFontTimesS = "25px Times New Roman";
const sCol1 = "white", sCol2 = "black"

                            // VARIABLES

let sEtat = "intro"
let nVolumeMusic = 0.5
let nVolumeSFX = 1

                            // VALEURS DÉPLACEMENT/POSITION

let nCoordYTitre = -10, nCoordYMenu = 900
let nPosGem1Y = 560, nPosGem2Y = 70
let nDeplacementGem1 = 0.3, nDeplacementGem2 = 0.3
let nPosBoxWY = oCanvas.height
let nPosBoxGY = oCanvas.height
let nPosBoxBY = oCanvas.height
let nDeplacementBox = 3

                            // VARIABLES DE JEU

let nNiveau = 0
let nScore = 0
let nChoix = undefined
let oEnigmeActuelle = {}
let aBanqueTemporaire = []

                                        // DÉCLARATION DES ÉNIGMES //
                                            // PAR DIFFICULTÉ //

        // TUTO - 3 énigmes

const aEnigmesTuto = [
    {
        aBlanche: [
            ["Les deux autres boîtes", "contiennent une gemme."]
        ],
        aGrise: [
            ["La boîte blanche dit vrai."]
        ],
        aNoire: [
            ["La gemme se trouve dans une", "boîte voisine."]
        ],
        nSolution: 1
    },
    {
        aBlanche: [
            ["La gemme est dans la boîte", "noire."]
        ],
        aGrise: [
            ["Les trois boîtes sont vides."]
        ],
        aNoire: [
            ["La boîte grise dit vrai."]
        ],
        nSolution: 2
    },
    {
        aBlanche: [
            ["La boîte grise dit vrai."]
        ],
        aGrise: [
            ["Il n'y a qu'une seule gemme."]
        ],
        aNoire: [
            ["La boîte blanche est vide."]
        ],
        nSolution: 0
    }
];

        // FACILE — 6 énigmes

const aEnigmesFacile = [
    {
        aBlanche: [
            ["La gemme se trouve dans la", "boîte noire."]
        ],
        aGrise: [
            ["La gemme se trouve dans une", "boîte voisine."]
        ],
        aNoire: [
            ["Les deux autres boîtes disent", "vrai."]
        ],
        nSolution: 0
    },
    {
        aBlanche: [
            ["La gemme se trouve dans une", "boîte voisine."]
        ],
        aGrise: [
            ["La gemme ne se trouve pas", "dans la boîte noire."]
        ],
        aNoire: [
            ["La boîte grise dit vrai."]
        ],
        nSolution: 0
    },
    {
        aBlanche: [
            ["La gemme se trouve dans", "cette boîte ou dans la boîte", "grise."]
        ],
        aGrise: [
            ["La gemme ne se trouve pas", "dans la boîte noire."]
        ],
        aNoire: [
            ["La boîte blanche et la boîte", "grise ont la même véracité."]
        ],
        nSolution: 2
    },
    {
        aBlanche: [
            ["La gemme se trouve dans la", "boîte noire."]
        ],
        aGrise: [
            ["La gemme ne se trouve pas", "dans la boîte blanche."]
        ],
        aNoire: [
            ["Au moins une des deux", "autres boîtes dit vrai."]
        ],
        nSolution: 1
    },
    {
        aBlanche: [
            ["La boîte noire est vide."]
        ],
        aGrise: [
            ["La gemme se trouve à gauche", "de la boîte noire."]
        ],
        aNoire: [
            ["La gemme se trouve à gauche", "de la boîte grise."]
        ],
        nSolution: 1
    },
    {
        aBlanche: [
            ["La gemme ne se trouve pas", "dans la boîte grise."]
        ],
        aGrise: [
            ["Tous les énoncés contiennent", "le mot « boîte »."]
        ],
        aNoire: [
            ["La boîte grise dit vrai."]
        ],
        nSolution: 1
    }
];

        // INTERMÉDIAIRE — 9 énigmes

const aEnigmesIntermediaire = [
    {
        aBlanche: [
            ["La boîte qui contient la", "gemme ment."]
        ],
        aGrise: [
            ["Une seule des trois boîtes dit", "vrai."]
        ],
        aNoire: [
            ["La boîte blanche et cette", "boîte disent toutes les deux", "vrai."]
        ],
        nSolution: 1
    },
    {
        aBlanche: [
            ["Une seule des deux boîtes", "vides dit vrai."]
        ],
        aGrise: [
            ["La boîte blanche et la boîte", "noire disent toutes les deux", "vrai ou toutes les deux faux."]
        ],
        aNoire: [
            ["La boîte qui contient la", "gemme ment."]
        ],
        nSolution: 1
    },
    {
        aBlanche: [
            ["La gemme se trouve à côté", "d’au moins une boîte qui dit", "vrai."]
        ],
        aGrise: [
            ["La boîte blanche ment."]
        ],
        aNoire: [
            ["La boîte grise contient la", "gemme."]
        ],
        nSolution: 1
    },
    {
        aBlanche: [
            ["La gemme se trouve dans la", "première boîte qui dit vrai."]
        ],
        aGrise: [
            ["La gemme se trouve dans la", "dernière boîte qui ment."]
        ],
        aNoire: [
            ["La gemme se trouve dans", "cette boîte."]
        ],
        nSolution: 0
    },
    {
        aBlanche: [
            ["Le nombre d’énoncés vrais", "est égal au nombre de boîtes", "situées à gauche de la", "gemme."]
        ],
        aGrise: [
            ["La boîte noire dit vrai."]
        ],
        aNoire: [
            ["Cette boîte contient la", "gemme."]
        ],
        nSolution: 1
    },
    {
        aBlanche: [
            ["La couleur de la boîte", "contenant la gemme est", "mentionnée dans un énoncé", "faux."]
        ],
        aGrise: [
            ["La boîte blanche dit vrai."]
        ],
        aNoire: [
            ["La boîte noire contient la", "gemme."]
        ],
        nSolution: 2
    },
    {
        aBlanche: [
            ["Deux boîtes voisines disent", "vrai."]
        ],
        aGrise: [
            ["La gemme se trouve à droite", "d’une boîte qui dit vrai."]
        ],
        aNoire: [
            ["La boîte blanche dit vrai."]
        ],
        nSolution: 2
    },
    {
        aBlanche: [
            ["Le mot « gemme » apparaît", "uniquement dans les énoncés", "faux."]
        ],
        aGrise: [
            ["La gemme se trouve dans", "cette boîte."]
        ],
        aNoire: [
            ["La boîte grise ment."]
        ],
        nSolution: 1
    },
    {
        aBlanche: [
            ["Toutes les boîtes voisines de", "celle contenant la gemme", "mentent."]
        ],
        aGrise: [
            ["La boîte qui contient la", "gemme dit vrai."]
        ],
        aNoire: [
            ["La boîte blanche contient la", "gemme."]
        ],
        nSolution: 2
    }
];

        // DIFFICILE — 9 énigmes

const aEnigmesDifficile = [
    {
        aBlanche: [
            ["La boîte noire dit vrai et une", "seule boîte dit vrai."]
        ],
        aGrise: [
            ["La gemme se trouve dans une", "boîte qui dit vrai et une seule", "boîte vide dit vrai."]
        ],
        aNoire: [
            ["La gemme se trouve à une", "extrémité."]
        ],
        nSolution: 2
    },
    {
        aBlanche: [
            ["Exactement une de ces", "affirmations est vraie : la", "boîte grise est vide ; la boîte", "noire dit vrai."]
        ],
        aGrise: [
            ["La boîte qui contient la", "gemme dit vrai."]
        ],
        aNoire: [
            ["La boîte blanche est vide et", "une seule boîte dit vrai."]
        ],
        nSolution: 0
    },
    {
        aBlanche: [
            ["Cette boîte ment et la gemme", "se trouve à côté d’une boîte", "qui dit vrai."]
        ],
        aGrise: [
            ["La boîte noire est vide."]
        ],
        aNoire: [
            ["La boîte blanche est vide et la", "boîte contenant la gemme dit", "vrai."]
        ],
        nSolution: 2
    },
    {
        aBlanche: [
            ["Il y a autant de boîtes qui", "disent vrai que de boîtes", "vides qui mentent."]
        ],
        aGrise: [
            ["La boîte blanche est vide et la", "boîte noire dit vrai."]
        ],
        aNoire: [
            ["Cette boîte contient la gemme", "et la boîte grise ment."]
        ],
        nSolution: 1
    },
    {
        aBlanche: [
            ["Il y a autant de boîtes qui", "disent vrai à gauche de la", "gemme qu’à sa droite."]
        ],
        aGrise: [
            ["Cette boîte est vide et la boîte", "noire dit vrai."]
        ],
        aNoire: [
            ["Cette boîte est vide et la boîte", "blanche dit vrai."]
        ],
        nSolution: 1
    },
    {
        aBlanche: [
            ["Les deux affirmations de la", "boîte noire sont fausses."]
        ],
        aGrise: [
            ["Cette boîte est vide et la boîte", "contenant la gemme dit vrai."]
        ],
        aNoire: [
            ["La boîte grise dit vrai et la", "boîte blanche est vide."]
        ],
        nSolution: 2
    },
    {
        aBlanche: [
            ["La couleur de la boîte", "contenant la gemme est", "mentionnée exactement une", "fois dans les énoncés vrais."]
        ],
        aGrise: [
            ["La boîte blanche est vide et la", "boîte noire ment."]
        ],
        aNoire: [
            ["La boîte grise dit vrai et la", "boîte blanche ment."]
        ],
        nSolution: 2
    },
    {
        aBlanche: [
            ["La boîte blanche a la même", "véracité que la boîte", "contenant la gemme."]
        ],
        aGrise: [
            ["La boîte blanche est la seule", "boîte qui dit vrai."]
        ],
        aNoire: [
            ["Il y a exactement une boîte", "qui dit vrai à gauche de la", "gemme."]
        ],
        nSolution: 2
    },
    {
        aBlanche: [
            ["La boîte contenant la gemme", "est la seule dont la véracité", "diffère de celle des deux", "autres."]
        ],
        aGrise: [
            ["La boîte blanche dit vrai et", "cette boîte est vide."]
        ],
        aNoire: [
            ["La boîte blanche est vide et", "exactement deux boîtes", "disent vrai."]
        ],
        nSolution: 1
    }
];

        // EXPERTE — 3 énigmes

const aEnigmesExperte = [
    {
        aBlanche: [
            ["Le premier énoncé de la boîte", "grise est vrai."],
            ["Les deux énoncés de la boîte", "grise sont vrais."]
        ],
        aGrise: [
            ["La boîte blanche contient la", "gemme."],
            ["L’énoncé de la boîte noire est", "vrai."]
        ],
        aNoire: [
            ["La boîte contenant la gemme", "est mixte."]
        ],
        nSolution: 1
    },
    {
        aBlanche: [
            ["La boîte noire dit entièrement", "vrai."]
        ],
        aGrise: [
            ["La boîte blanche dit", "entièrement faux."],
            ["La gemme se trouve à côté", "d’une boîte qui dit", "entièrement vrai."]
        ],
        aNoire: [
            ["La boîte blanche contient la", "gemme."],
            ["La boîte grise dit entièrement", "vrai."]
        ],
        nSolution: 2
    },
    {
        aBlanche: [
            ["La gemme se trouve à droite", "de la boîte qui dit vrai."],
            ["La gemme se trouve à gauche", "de la boîte qui dit faux."]
        ],
        aGrise: [],
        aNoire: [
            ["La gemme se trouve à gauche", "de la boîte qui dit vrai."],
            ["La boîte blanche est vide."]
        ],
        nSolution: 1
    }
];

        // BANQUE D'ÉNIGMES //

const aBanqueEnigmes = [
    aEnigmesTuto,
    aEnigmesFacile,
    aEnigmesIntermediaire,
    aEnigmesDifficile,
    aEnigmesExperte
];

        // BOÎTES COMME OBJETS //

const aBoites = [
    {
        sCouleur: "Blanche",
        nPosX: 167,
        nPosY: 580
    },
    {
        sCouleur: "Grise",
        nPosX: 718,
        nPosY: 580
    },
    {
        sCouleur: "Noire",
        nPosX: 1269,
        nPosY: 580
    }
]

        // ORDRE DE DIFFICULTÉ //

const aDifficultes = [0, 1, 1, 2, 2, 2, 3, 3, 3, 4]

                                        // CHARGEMENT DES IMAGES ET SONS/MUSIQUE //

                    // IMAGES

    // BACKGROUND

let iBgd = new Image();
iBgd.src = sImgFile + "background.png"

    // GEM

let iWhiteGem = new Image();
iWhiteGem.src = sImgFile + "gemwhite.png"

    // CLOSED BOXES

let iCBoxW = new Image();
iCBoxW.src = sImgFile + "cboxwhite.png"
let iCBoxG = new Image();
iCBoxG.src = sImgFile + "cboxgrey.png"
let iCBoxB = new Image();
iCBoxB.src = sImgFile + "cboxblack.png"

    // OPENED BOXES

let iOBoxW = new Image();
iOBoxW.src = sImgFile + "oboxwhite.png"
let iOBoxG = new Image();
iOBoxG.src = sImgFile + "oboxgrey.png"
let iOBoxB = new Image();
iOBoxB.src = sImgFile + "oboxblack.png"

    // ÉNONCÉS

let iEnonceW = new Image();
iEnonceW.src = sImgFile + "enonceW.png"
let iEnonceG = new Image();
iEnonceG.src = sImgFile + "enonceG.png"
let iEnonceB = new Image();
iEnonceB.src = sImgFile + "enonceB.png"

    // ICONS AUDIO

let iVolumeOn = new Image()
iVolumeOn.src = sImgFile + "volumeON.png"
let iVolumeOff = new Image()
iVolumeOff.src = sImgFile + "volumeOFF.png"

    // ICON RÈGLE

let iRegles = new Image()
iRegles.src = sImgFile + "regles.png"
let iRetour = new Image()
iRetour.src = sImgFile + "x.png"

                    // AUDIO

    // MUSIQUE

let sfxMusique = new Audio()
sfxMusique.src = sMusicFile + "musique.wav"
sfxMusique.loop = true  // Non-vu en classe, permet de relancer la musique quand la lecture du fichier audio est finie
sfxMusique.volume = nVolumeMusic   // Non-vu en classe, permet d'ajuster le volume (pretty self-explanatory)

    // SOUND EFFECTS (SFX)

let sfxGranted = new Audio()
sfxGranted.src = sSfxFile + "réussi.wav"
sfxGranted.playbackRate = 1.5 // Non-vu en classe, permet de modifier la vitesse de lecture d'un fichier audio
sfxGranted.volume = nVolumeSFX // Non-vu en classe, permet d'ajuster le volume (pretty self-explanatory)

let sfxDenied = new Audio()
sfxDenied.src = sSfxFile + "échoué.wav"
sfxDenied.volume = nVolumeSFX // Non-vu en classe, permet d'ajuster le volume (pretty self-explanatory)


                                        // PROGRAMME PRINCIPAL //

/**
 * @description Permets de load les assets avant de démarrer le jeu
 * @param void
 * @returns void
 */
function demarrer(){
    if (sEtat === "jeu"){
        initialiserPartie()
    }
    oCanvas.addEventListener("click", ecouterClickIntro)
    oCanvas.addEventListener("click", ecouterClickBoites)
    oCanvas.addEventListener("click", ecouterClickContinuer)
    oCanvas.addEventListener("click", ecouterClickAudio)
    oCanvas.addEventListener("click", ecouterClickRegles)
    oCanvas.addEventListener("click", ecouterClickRecommencer)
    requestAnimationFrame(boucler)
}

window.addEventListener("load", demarrer)

                                                            // FONCTIONS //

                                        // FONCTIONS DE LA BOUCLE //

/**
 * @description Boucle le jeu
 * @param void
 * @returns void
 */
function boucler(){
    if(sEtat === "intro"){
        intro()
    } else {
        if(sEtat === "jeu"){
            jouer()
        } else {
            if(sEtat === "fin"){
                fin()
            } else {
                if(sEtat === "regles"){
                    regles()
                }
            }
        }
    }
    if(sEtat === "jeu" || sEtat === "regles"){
        afficherBoutonRegles()
    }
    requestAnimationFrame(boucler)
}

/**
 * @description Permet de changer l'état du jeu (intro/jeu/fin/règles)
 * @param {string} sNouvelEtat
 * @returns void
 */
function changerEtat(sNouvelEtat){
    sEtat = sNouvelEtat
}

/**
 * @description Permet de lancer l'intro après "load" via boucler()
 * @param void
 * @returns void
 */
function intro(){
    afficherBackground()
    defilerJouer("Jouer", 1, 1370)
    defilerTitre("Æ n i g m a", 1, 100)
    sfxMusique.play()
}

/**
 * @description Permet de lancer le jeu après l'intro via boucler()
 * @param void
 * @returns void
 */
function jouer(){
    afficherBackground()
    defilerBoites()
    afficherBoxEnonces()
    afficherProgression()
    afficherOptionsAudio()
    if (nChoix === undefined){
        appelerAfficherEnonces()
    } else {
        afficherGemme()
        afficherContinuer()
    }
}

/**
 * @description Affiche l'écran de règles
 * @param void
 * @returns void
 */
function regles(){
    afficherBackground()
    afficherRegles()
    afficherProgression()
    afficherOptionsAudio()
}

/**
 * @description Affiche l'écran de fin
 * @param void
 * @returns void
 */
function fin(){
    afficherBackground()
    afficherOptionsAudio()
    afficherFin()
    afficherRecommencer()
}

                                        // FONCTIONS UTILITAIRE //

/**
 * @description Nettoie le canvas puis affiches l'image d'arrière-plan
 * @param void
 * @returns void
 */
function afficherBackground(){
    oContexte.clearRect(0, 0, oCanvas.width, oCanvas.height)
    oContexte.drawImage(iBgd, 0, 0, oCanvas.width, oCanvas.height)
}

                                        // FONCTIONS D'INTERACTIVITÉ (CLICKS) //

    // INTRO

/**
 * @description Permet d'écouter l'event "click" lorsque dans le menu principal
 * @param {MouseEvent} oEvent
 * @returns void
 */
function ecouterClickIntro(oEvent){
    if (sEtat === "intro"
        && nCoordYMenu <= oCanvas.height / 2
        && oEvent.offsetX >= 1370
        && oEvent.offsetX <= 1720
        && oEvent.offsetY >= nCoordYMenu - 45
        && oEvent.offsetY <= nCoordYMenu + 25){
        initialiserPartie()
        changerEtat("jeu")
    }
}

    // JEU

/**
 * @description Détecte un click sur une des trois boîtes
 * @param {MouseEvent} oEvent
 * @returns void
 */
function ecouterClickBoites(oEvent){
    if (sEtat === "jeu"
        && nPosBoxWY <= 580
        && nPosBoxGY <= 580
        && nPosBoxBY <= 580
        && nChoix === undefined){
        for (let i = 0; i < aBoites.length; i++){
            const oBoite = aBoites[i]

            if (oEvent.offsetX >= oBoite.nPosX
                && oEvent.offsetX <= oBoite.nPosX + 384
                && oEvent.offsetY >= oBoite.nPosY
                && oEvent.offsetY <= oBoite.nPosY + 273) {

                nChoix = i
                verifierReponse()
            }
        }
    }
}

/**
 * @description Détecte un click sur le bouton Continuer
 * @param {MouseEvent} oEvent
 * @returns void
 */
function ecouterClickContinuer(oEvent){
    if (sEtat === "jeu"
        && nChoix !== undefined
        && oEvent.offsetX >= 560
        && oEvent.offsetX <= 1260
        && oEvent.offsetY >= 0
        && oEvent.offsetY <= 90){

        niveauSuivant()
    }
}

    // SETTINGS & INFOS

/**
 * @description Permet de consulter les règles ou de revenir au jeu
 * @param {MouseEvent} oEvent
 * @returns void
 */
function ecouterClickRegles(oEvent){
    if(oEvent.offsetX >= 1697
        && oEvent.offsetX <= 1777
        && oEvent.offsetY >= 770
        && oEvent.offsetY <= 850){

        if(sEtat === "jeu"){
            changerEtat("regles")
        } else {
            if(sEtat === "regles"){
                changerEtat("jeu")
            }
        }
    }
}

/**
 * @description Permet de couper ou de réactiver la musique et/ou les SFX
 * @param {MouseEvent} oEvent
 * @returns void
 */
function ecouterClickAudio(oEvent){

    // MUSIQUE

    if(oEvent.offsetX >= 43
    && oEvent.offsetX <= 123
    && oEvent.offsetY >= 650
    && oEvent.offsetY <= 730){
        if(nVolumeMusic === 0){
            nVolumeMusic = 0.5
        } else {
            nVolumeMusic = 0
        }
        sfxMusique.volume = nVolumeMusic
    }

    // SFX

    if(oEvent.offsetX >= 43
    && oEvent.offsetX <= 123
    && oEvent.offsetY >= 770
    && oEvent.offsetY <= 850){
        if(nVolumeSFX === 0){
            nVolumeSFX = 1
        } else {
            nVolumeSFX = 0
        }
        sfxGranted.volume = nVolumeSFX
        sfxDenied.volume = nVolumeSFX
    }
}

    // ÉCRAN DE FIN

/**
 * @description Permet de recommencer une nouvelle partie
 * @param {MouseEvent} oEvent
 * @returns void
 */
function ecouterClickRecommencer(oEvent){
    if(sEtat === "fin"
        && oEvent.offsetX >= 560
        && oEvent.offsetX <= 1260
        && oEvent.offsetY >= 650
        && oEvent.offsetY <= 740){

        initialiserPartie()
        changerEtat("jeu")
    }
}

                                        // FONCTIONS DE UI & AFFICHAGE //

                    // INTRO

    // TITRE

/**
 * @description Permet d'afficher le titre puis le défiler vers le bas jusqu'à la moitié du canvas
 * @param {string} sTexte
 * @param {Number} nPixel
 * @param {Number} nCoordX
 * @returns
 */
function defilerTitre(sTexte, nPixel, nCoordX){
    oContexte.font = sFontCourierL
    oContexte.fillStyle = sCol1
    oContexte.clearRect(nCoordX - 10, nCoordYTitre - 50, 350, 70)
    oContexte.fillText(sTexte, nCoordX, nCoordYTitre);
    if (nCoordYTitre < oCanvas.height / 2) {
        nCoordYTitre = nCoordYTitre + nPixel;
    }
}

    // BOUTON JOUER

/**
 * @description Permet d'afficher le bouton jouer puis le défiler vers le haut jusqu'à la moitié du canvas
 * @param {string} sTexte
 * @param {Number} nPixel
 * @param {Number} nCoordX
 * @returns
 */
function defilerJouer(sTexte, nPixel, nCoordX){
    oContexte.font = sFontCourierL
    oContexte.fillStyle = sCol1
    oContexte.clearRect(nCoordX, nCoordYMenu + 25, 350, -70)
    oContexte.fillText(sTexte, nCoordX + 100, nCoordYMenu)
    if (nCoordYMenu > oCanvas.height / 2) {
        nCoordYMenu = nCoordYMenu - nPixel;
    } else {
        afficherRegles()
        animerGems()
        afficherOptionsAudio()
    }
}

    // RÈGLES

/**
 * @description Permet d'afficher le synopsis et les règles du jeu
 * @param void
 * @returns void
 */
function afficherRegles(){
    oContexte.font = sFontCourierXL
    oContexte.fillStyle = sCol1
    oContexte.fillText("Æ", 870, 150)
    oContexte.font = sFontCourierM
    oContexte.fillText("Trois boîtes vous seront présentées.", 510, 250)
    oContexte.fillText("En tenant compte des règles suivantes:", 490, 290)
    oContexte.font = sFontTimesM
    oContexte.fillText("Il y aura toujours au moins une boîte qui dit vrai.", 535, 370)
    oContexte.fillText("Il y aura toujours au moins une boîte qui dit faux.", 530, 415)
    oContexte.fillText("Une seule des boîtes contient une gemme.", 590, 460)
    oContexte.fillText("Vous n'avez qu'un seul essai par énigme.", 595, 505)
    oContexte.font = sFontCourierM
    oContexte.fillText("Tentez de réunir les 10 gemmes", 560, 585)
    oContexte.font = sFontCourierL
    oContexte.fillText("Bonne chance...", 670, 685)
    oContexte.font = sFontCourierS
    oContexte.fillText("Ou plutôt, bonne réflexion!", 700, 740)
}

    // GEMS

/**
 * @description Permet d'animer les gemmes lors de l'intro
 * @param void
 * @returns void
 */
function animerGems(){
    nPosGem1Y = nPosGem1Y + nDeplacementGem1
    if (nPosGem1Y >= 580 || nPosGem1Y <= 540){
        nDeplacementGem1 = -nDeplacementGem1
    }

    nPosGem2Y = nPosGem2Y - nDeplacementGem2
    if (nPosGem2Y >= 90 || nPosGem2Y <= 50){
        nDeplacementGem2 = -nDeplacementGem2
    }

    oContexte.drawImage(iWhiteGem, 1420, nPosGem1Y, 256, 256)
    oContexte.drawImage(iWhiteGem, 140, nPosGem2Y, 256, 256)
}

                    // JEU

    // BOÎTES

/**
 * @description Affiche les boîtes
 * @param void
 * @returns void
 */
function defilerBoites(){
    if (nPosBoxWY > 580){
        nPosBoxWY = nPosBoxWY - nDeplacementBox
    }

    if (nPosBoxWY <= 740 && nPosBoxGY > 580){
        nPosBoxGY = nPosBoxGY - nDeplacementBox
    }

    if (nPosBoxGY <= 740 && nPosBoxBY > 580){
        nPosBoxBY = nPosBoxBY - nDeplacementBox
    }

    if (nChoix === undefined){
        oContexte.drawImage(iCBoxW, 167, nPosBoxWY, 384, 273)
        oContexte.drawImage(iCBoxG, 718, nPosBoxGY, 384, 273)
        oContexte.drawImage(iCBoxB, 1269, nPosBoxBY, 384, 273)
    } else {
        oContexte.drawImage(iOBoxW, 167, nPosBoxWY, 384, 273)
        oContexte.drawImage(iOBoxG, 718, nPosBoxGY, 384, 273)
        oContexte.drawImage(iOBoxB, 1269, nPosBoxBY, 384, 273)
    }
}

    // ÉNONCÉS

/**
 * @description Affiche les cadres d'énoncés
 * @param void
 * @returns void
 */
function afficherBoxEnonces(){
    oContexte.drawImage(iEnonceW, 142, 99, 435, 435)
    oContexte.drawImage(iEnonceG, 693, 99, 435, 435)
    oContexte.drawImage(iEnonceB, 1244, 99, 435, 435)
}

/**
 * @description Affiche le ou les énoncé(s) d'une boîte en les centrant verticalement selon leur nombres de lignes
 * @param {array} aEnonces
 * @param {number} nX
 * @param {number} nY
 * @returns void
 */
function afficherEnonces(aEnonces, nX, nY){ 
    let nNbLignes = 0
    for (let i = 0; i < aEnonces.length; i++){
        nNbLignes = nNbLignes + aEnonces[i].length
    }

    nY = nY - (nNbLignes - 1) * 35 / 2
    if (aEnonces.length === 2) {
        nY = nY - 25 / 2
    }

    for (let i = 0; i < aEnonces.length; i++){
        for (let j = 0; j < aEnonces[i].length; j++){
            oContexte.fillText(aEnonces[i][j], nX, nY)
            nY = nY + 35
        }

        nY = nY + 25
    }
}

/**
 * @description Appelle à afficher les énoncés des trois boîtes
 * @param void
 * @returns void
 */
function appelerAfficherEnonces(){
    oContexte.font = sFontTimesS
    oContexte.fillStyle = sCol1

    afficherEnonces(oEnigmeActuelle.aBlanche, 192, 325)
    afficherEnonces(oEnigmeActuelle.aGrise, 743, 325)
    afficherEnonces(oEnigmeActuelle.aNoire, 1294, 325)
}

    // GEMS (RÉPONSE)

/**
 * @description Affiche la gemme dans le cadre de la boîte solution
 * @param void
 * @returns void
 */
function afficherGemme(){
    if (oEnigmeActuelle.nSolution === 0){
        oContexte.drawImage(iWhiteGem, 231, 188, 256, 256)
    }

    if (oEnigmeActuelle.nSolution === 1){
        oContexte.drawImage(iWhiteGem, 782, 188, 256, 256)
    }

    if (oEnigmeActuelle.nSolution === 2){
        oContexte.drawImage(iWhiteGem, 1333, 188, 256, 256)
    }
}

    // PROGRESSION ET SCORE

/**
 * @description Affiche le score et le niveau actuel du joueur
 * @param void
 * @returns void
 */
function afficherProgression(){
    oContexte.font = sFontCourierS
    oContexte.fillStyle = sCol1

    oContexte.fillText("Niveau : " + nNiveau + "/10", 50, 50)
    oContexte.fillText("Score : " + nScore, 1550, 50)
    oContexte.drawImage(iWhiteGem, 1700, 20, 40, 40)
}

    // NIVEAU TERMINÉ

/**
 * @description Affiche le bouton Continuer
 * @param void
 * @returns void
 */
function afficherContinuer(){
    oContexte.fillStyle = sCol2
    oContexte.fillRect(560, 0, 700, 90) // Non-vu en classe, mais présent dans les notes de cours

    oContexte.font = sFontCourierL
    oContexte.fillStyle = sCol1
    oContexte.fillText("CONTINUER", 775, 60)
}

    // SETTINGS & INFOS

/**
 * @description Affiche les icônes de volume de la musique et des SFX
 * @param void
 * @returns void
 */
function afficherOptionsAudio(){
    if(nVolumeMusic === 0){
        oContexte.drawImage(iVolumeOff, 43, 650, 80, 80)
    } else {
        oContexte.drawImage(iVolumeOn, 43, 650, 80, 80)
    }

    if(nVolumeSFX === 0){
        oContexte.drawImage(iVolumeOff, 43, 770, 80, 80)
    } else {
        oContexte.drawImage(iVolumeOn, 43, 770, 80, 80)
    }

    oContexte.font = sFontCourierS
    oContexte.fillStyle = sCol1

    oContexte.fillText("Musique", 31, 755)
    oContexte.fillText("SFX", 61, 875)
}

/**
 * @description Affiche le bouton de consultation des règles
 * @param void
 * @returns void
 */
function afficherBoutonRegles(){
    oContexte.font = sFontCourierS
    oContexte.fillStyle = sCol1
    if(sEtat === "regles"){
        oContexte.drawImage(iRetour, 1702, 775, 70, 70)
        oContexte.fillText("Retour", 1692, 875)
    } else {
        if(sEtat === "jeu"){
            oContexte.drawImage(iRegles, 1697, 770, 80, 80)
            oContexte.fillText("Règles", 1692, 875)
    }
}
}

    // ÉCRAN DE FIN

/** 
 * @description Affiche le message de fin
 * @param void
 * @returns void
*/
function afficherFin(){
    oContexte.fillStyle = sCol1
    oContexte.font = "70px Courier New"
    oContexte.fillText("Æ n i g m a", 679, 150)
    oContexte.font = sFontCourierL
    oContexte.fillText("Partie terminée", 685, 250)
    oContexte.drawImage(iWhiteGem, 846, 320, 128, 128)
    oContexte.font = sFontCourierXL
    if(nScore === 10){
        oContexte.fillText(nScore + "/10", 760, 570)
    } else {
        oContexte.fillText(nScore + "/10", 790, 570)
    }
}

/**
 * @description Affiche le bouton Recommencer
 * @param void
 * @returns void
 */
function afficherRecommencer(){
    oContexte.fillStyle = sCol2
    oContexte.fillRect(560, 650, 700, 90)

    oContexte.font = sFontCourierL
    oContexte.fillStyle = sCol1
    oContexte.fillText("RECOMMENCER", 745, 710)
}

                                        // FONCTIONS DES ÉNIGMES ET NIVEAUX

    // DÉBUT DE PARTIE

/**
 * @description Initialise les variables de la partie
 * @param void
 * @returns void
 */
function initialiserPartie(){
    nNiveau = 1
    nScore = 0
    nChoix = undefined

    nPosBoxWY = oCanvas.height
    nPosBoxGY = oCanvas.height
    nPosBoxBY = oCanvas.height

    copierBanque()
    choisirEnigme(0)
}

/**
 * @description Copie la banque d'énigmes dans une banque temporaire pour ne pas répéter les énigmes lors d'une partie
 * @param void
 * @returns void
 */
function copierBanque(){
    aBanqueTemporaire = []

    for (let i = 0; i < aBanqueEnigmes.length; i++){
        aBanqueTemporaire.push([])

        for (let j = 0; j < aBanqueEnigmes[i].length; j++){
            aBanqueTemporaire[i].push(aBanqueEnigmes[i][j])
        }
    }
}

/**
 * @description Sélectionne une énigme puis la retire de la banque temporaire
 * @param {number} nDifficulte
 * @returns void
 */
function choisirEnigme(nDifficulte){
    let aEnigmes = aBanqueTemporaire[nDifficulte]
    let nIndex = Math.floor(Math.random() * aEnigmes.length)

    oEnigmeActuelle = aEnigmes[nIndex]

    aEnigmes.splice(nIndex, 1)
}

    // FIN D'UN NIVEAU

/**
 * @description Vérifie si le joueur a sélectionné la bonne boîte
 * @param void
 * @returns void
 */
function verifierReponse(){
    if (nChoix === oEnigmeActuelle.nSolution){
        nScore++
        sfxGranted.play()
    } else {
        sfxDenied.play()
    }
}

/**
 * @description Passe à l'énigme suivante ou termine la partie
 * @param void
 * @returns void
 */
function niveauSuivant(){
    nNiveau++

    if (nNiveau > 10) {
        changerEtat("fin")
    } else {
        nChoix = undefined

        nPosBoxWY = oCanvas.height
        nPosBoxGY = oCanvas.height
        nPosBoxBY = oCanvas.height

        let nDifficulte = aDifficultes[nNiveau - 1]

        choisirEnigme(nDifficulte)
    }
}