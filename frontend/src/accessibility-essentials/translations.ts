export type Language = 'en' | 'fr'

export type Translation = {
  documentTitle: string
  heading: string
  placeholder: string
  heroImageAlt: string
  openSite: string
  about: string
  aboutStory: string
  aboutDisclaimer: string
  profile: string
  profilePlaceholder: string
  features: string
  addReview: string
  viewReviews: string
  featureComingSoon: string
  reviewName: string
  reviewText: string
  save: string
  cancel: string
  reviewNameRequired: string
  reviewTextRequired: string
  reviewSaved: string
  noReviewsYet: string
  sampleReviews: string
  sampleReview: string
  sampleReviewer: string
  sampleReviewOne: string
  sampleReviewTwo: string
  history: string
  myths: string
  ships: string
  routes: string
  sources: string
  contentComingSoon: string
  brand: string
  brandHome: string
  learn: string
  learnAria: string
  more: string
  moreAria: string
  mainNavigation: string
  imageGallery: string
  galleryImageAlt: string
  noImagesAvailable: string
  close: string
  footerRights: string
  nightMode: string
  colours: string
  backgroundColour: string
  textColour: string
  resetColours: string
  language: string
  switchToEnglish: string
  switchToFrench: string
  contrastWarning: (ratio: string) => string
}

export const translations: Record<Language, Translation> = {
  en: {
    documentTitle: 'Piracy: The Real Story Behind the Flag',
    heading: 'Piracy: The Real Story Behind the Flag',
    placeholder: 'The website goes here.',
    heroImageAlt: 'Historical image illustrating the truth about pirates',
    openSite: 'Open the site',
    about: 'About',
    aboutStory:
      'Here are two plain sentences for the About popup of a personal website about the history of pirates:\n\n1.  I’ve spent a lifetime exploring the tales of daring captains and hidden treasures.\n2.  I’m fascinated by the stories of those who sailed the seas and challenged the law.',
    aboutDisclaimer:
      'AI helped write the code and text and find sources. Historical claims are to be checked against cited sources.',
    profile: 'Profile',
    profilePlaceholder: 'Your profile and reviews will appear here.',
    features: 'Features',
    addReview: 'Add Review',
    viewReviews: 'View Reviews',
    featureComingSoon: 'This feature will be available soon.',
    reviewName: 'Name',
    reviewText: 'Review',
    save: 'Save',
    cancel: 'Cancel',
    reviewNameRequired: 'Please enter your name.',
    reviewTextRequired: 'Please enter a review.',
    reviewSaved: 'Your review has been saved.',
    noReviewsYet: 'No reviews yet.',
    sampleReviews: 'Sample reviews',
    sampleReview: 'Sample',
    sampleReviewer: 'Sample reviewer',
    sampleReviewOne:
      'This is a placeholder review shown until saved reviews are available.',
    sampleReviewTwo:
      'Use Add Review to save your own review on this device.',
    history: 'History',
    myths: 'Myths',
    ships: 'Ships',
    routes: 'Routes',
    sources: 'Sources',
    contentComingSoon: 'Content coming soon.',
    brand: 'Brand',
    brandHome: 'Brand: return to top of page',
    learn: 'Learn',
    learnAria: 'Jump to the History section',
    more: 'More',
    moreAria: 'Jump to the Sources section',
    mainNavigation: 'Main navigation',
    imageGallery: 'Image gallery',
    galleryImageAlt: 'An illustration introducing the history of piracy',
    noImagesAvailable: 'No images available.',
    close: 'Close',
    footerRights: '© 2026 Sequoya. All rights reserved.',
    nightMode: 'Night mode',
    colours: 'Colours',
    backgroundColour: 'Background colour',
    textColour: 'Text colour',
    resetColours: 'Reset',
    language: 'Language',
    switchToEnglish: 'Switch to English',
    switchToFrench: 'Switch to French',
    contrastWarning: (ratio) =>
      `Low contrast (${ratio}:1). Choose colours with at least 4.5:1 contrast.`,
  },
  fr: {
    documentTitle: 'La piraterie : la véritable histoire derrière le drapeau',
    heading: 'La piraterie : la véritable histoire derrière le drapeau',
    placeholder: 'Le site web se trouvera ici.',
    heroImageAlt: 'Image historique illustrant la vérité sur les pirates',
    openSite: 'Ouvrir le site',
    about: 'À propos',
    aboutStory:
      'Voici deux phrases simples pour la fenêtre « À propos » d’un site personnel consacré à l’histoire des pirates :\n\n1.  J’ai passé ma vie à explorer les récits de capitaines audacieux et de trésors cachés.\n2.  Je suis fasciné par les histoires de ceux qui ont navigué sur les mers et défié la loi.',
    aboutDisclaimer:
      'L’IA a aidé à rédiger le code et le texte et à trouver des sources. Les affirmations historiques doivent être vérifiées à l’aide des sources citées.',
    profile: 'Profil',
    profilePlaceholder: 'Votre profil et vos avis apparaîtront ici.',
    features: 'Fonctionnalités',
    addReview: 'Ajouter un avis',
    viewReviews: 'Voir les avis',
    featureComingSoon: 'Cette fonctionnalité sera bientôt disponible.',
    reviewName: 'Nom',
    reviewText: 'Avis',
    save: 'Enregistrer',
    cancel: 'Annuler',
    reviewNameRequired: 'Veuillez saisir votre nom.',
    reviewTextRequired: 'Veuillez saisir un avis.',
    reviewSaved: 'Votre avis a été enregistré.',
    noReviewsYet: 'Aucun avis pour le moment.',
    sampleReviews: 'Avis exemples',
    sampleReview: 'Exemple',
    sampleReviewer: 'Lecteur exemple',
    sampleReviewOne:
      'Ceci est un avis fictif affiché en attendant des avis enregistrés.',
    sampleReviewTwo:
      'Utilisez Ajouter un avis pour enregistrer votre propre avis sur cet appareil.',
    history: 'Histoire',
    myths: 'Mythes',
    ships: 'Navires',
    routes: 'Itinéraires',
    sources: 'Sources',
    contentComingSoon: 'Contenu à venir.',
    brand: 'Marque',
    brandHome: 'Marque : revenir en haut de la page',
    learn: 'Apprendre',
    learnAria: 'Aller à la section Histoire',
    more: 'Plus',
    moreAria: 'Aller à la section Sources',
    mainNavigation: 'Navigation principale',
    imageGallery: 'Galerie d’images',
    galleryImageAlt:
      'Une illustration présentant l’histoire de la piraterie',
    noImagesAvailable: 'Aucune image disponible.',
    close: 'Fermer',
    footerRights: '© 2026 Sequoya. Tous droits réservés.',
    nightMode: 'Mode nuit',
    colours: 'Couleurs',
    backgroundColour: 'Couleur de fond',
    textColour: 'Couleur du texte',
    resetColours: 'Réinitialiser',
    language: 'Langue',
    switchToEnglish: 'Passer en anglais',
    switchToFrench: 'Passer en français',
    contrastWarning: (ratio) =>
      `Contraste insuffisant (${ratio}:1). Choisissez des couleurs avec un contraste d’au moins 4,5:1.`,
  },
}
