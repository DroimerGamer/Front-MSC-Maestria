export interface Accordion {
   title?: string,
   content?: string,
   closeOhters?: boolean,
   icon?: string,
}


export interface featuredTutorial {
   id: number,
   rating: number,
   img: string,
   post: string,
   desc: string,
   date: string,
}

export const accordion1: Accordion[] = [
   
]

export const accordion2: Accordion[] = [
   {
      title: "WordPress Site Maintenance ?",
      content: "We’ve just published a detailed on how to backup your WordPress website, however, if you’re in a hurry, here’s a quick solution.",
      icon: "file-text"
   },
   {
      title: "WordPress in Your Language ?",
      content: "As of version 4.0, you can have WordPress automatically install the language of your choice during the installation process.",
      icon: "file-text"
   },
   {
      title: "Integrating WordPress with Your Website ?",
      content: "How you approach this process will depend on which web host you use. For example, a lot of hosting providers use cPanel, which includes an option to set up subdomains with just a few clicks.",
      icon: "file-text"
   },
]

export const accordion3: Accordion[] = [
   {
     title: "¿Qué es el sistema de predicción de riesgo de muerte súbita cardiaca?",
     content: "El sistema de predicción de riesgo de muerte súbita cardiaca es una herramienta basada en inteligencia artificial diseñada para evaluar el riesgo de un individuo de sufrir un evento de muerte súbita cardiaca.",
     icon: "file-text"
   },
   {
     title: "¿Cómo funciona el sistema de predicción de riesgo?",
     content: "El sistema funciona al analizar datos clínicos y resultados de pruebas médicas para proporcionar una estimación del riesgo de muerte súbita cardiaca. Utiliza modelos de inteligencia artificial entrenados para este propósito.",
     icon: "file-text"
   },
   {
     title: "¿Quién puede beneficiarse del uso de este sistema?",
     content: "El sistema puede beneficiar a pacientes con condiciones cardíacas, médicos y profesionales de la salud que deseen evaluar el riesgo de muerte súbita cardiaca en sus pacientes.",
     icon: "file-text"
   },
   {
     title: "¿Cómo se utilizan los resultados del sistema en la práctica médica?",
     content: "Los resultados del sistema se utilizan para ayudar a los médicos a tomar decisiones informadas sobre el manejo y tratamiento de pacientes con riesgo de muerte súbita cardiaca.",
     icon: "file-text"
   },
   {
     title: "¿Es el sistema preciso en sus predicciones?",
     content: "El sistema ha sido validado y utiliza técnicas avanzadas de inteligencia artificial para mejorar la precisión de sus predicciones, aunque siempre se debe considerar el juicio clínico del médico.",
     icon: "file-text"
   },
   {
     title: "¿Qué datos son necesarios para utilizar el sistema?",
     content: "Para utilizar el sistema, se necesitan datos clínicos como historiales médicos, resultados de electrocardiogramas (ECG) y otros exámenes relevantes para evaluar el riesgo.",
     icon: "file-text"
   },
   {
     title: "¿Cómo se protege la privacidad de los datos de los pacientes en este sistema?",
     content: "El sistema implementa medidas de seguridad como encriptación de datos y acceso restringido para proteger la privacidad y confidencialidad de la información del paciente.",
     icon: "file-text"
   },
   {
     title: "¿Qué hacer si se obtiene un resultado de alto riesgo en el sistema?",
     content: "Si se obtiene un resultado de alto riesgo, se recomienda que el paciente consulte a su médico para una evaluación más detallada y la implementación de medidas preventivas o de tratamiento.",
     icon: "file-text"
   },
   {
     title: "¿Cuál es la importancia de la prevención en la muerte súbita cardiaca?",
     content: "La prevención es clave para reducir el riesgo de muerte súbita cardiaca, y el sistema puede ayudar en la identificación temprana de pacientes con mayor riesgo para implementar estrategias preventivas.",
     icon: "file-text"
   },
   {
     title: "¿Cuándo se debe actualizar la información en el sistema?",
     content: "La información debe actualizarse regularmente a medida que haya cambios en la condición médica del paciente o se realicen nuevas evaluaciones para mantener la precisión de las predicciones.",
     icon: "file-text"
   }
 ]
 

export const accordion4: Accordion[] = [
   {
      title: "Integrating WordPress with Your Website ?",
      content: "How you approach this process will depend on which web host you use. For example, a lot of hosting providers use cPanel, which includes an option to set up subdomains with just a few clicks.",
      icon: "file-text"
   },
   {
      title: "WordPress Site Maintenance ?",
      content: "We’ve just published a detailed on how to backup your WordPress website, however, if you’re in a hurry, here’s a quick solution.",
      icon: "file-text"
   },
   {
      title: "WordPress in Your Language ?",
      content: "As of version 4.0, you can have WordPress automatically install the language of your choice during the installation process.",
      icon: "file-text"
   },
   {
      title: "Validating a Website ?",
      content: "Validating a website is the process of ensuring that the pages on the website conform to the norms or standards defined by various organizations.",
      icon: "file-text"
   },
   {
      title: "Meta Tags in WordPress ?",
      content: "Manually adding meta tags in WordPress is relatively simple. For this demo, we’ll use the example from the WordPress Codex. Imagine you’re Harriet Smith, a veterinarian who blogs about their animal stories on WordPress.",
      icon: "file-text"
   },
]

export const navigation = [
   {
      icon: 'edit',
      title: 'Tutorials',

   },
   {
      icon: 'globe',
      title: 'Help center',

   },
   {
      icon: 'book-open',
      title: 'Knowledgebase',
   },
   {
      icon: 'file-text',
      title: 'Articles',
      count: '42'
   },

   {
      icon: 'youtube',
      title: 'Video Tutorials',
      count: '648'

   },
   {
      icon: 'message-circle',
      title: 'Ask our community',
   },
   {
      icon: 'mail',
      title: 'Contact us',

   },
   {
      icon: 'message-circle',
      title: 'Ask our community',

   },
   {
      icon: 'mail',
      title: 'Contact us',

   }
]

export let faqData: featuredTutorial[] = [
   {
      id: 1,
      rating: 4,
      img: 'assets/images/faq/1.jpg',
      post: 'Web Design',
      desc: "A Web Designing course belongs to the field of Computer Science and IT. It enables students to learn.",
      date: 'Dec 15, 2023',
   },
   {
      id: 2,
      rating: 2,
      img: 'assets/images/faq/2.jpg',
      post: 'Web Development',
      desc: "This course is designed to start you on a path toward future studies in web development and design.",
      date: 'Mar 02, 2023',
   },
   {
      id: 3,
      rating: 5,
      img: 'assets/images/faq/3.jpg',
      post: 'UI Design',
      desc: "User interface design (UI) is the design for machines and software, such as mobile devices, computers.",
      date: 'Feb 04, 2023',
   },
   {
      id: 4,
      rating: 3,
      img: 'assets/images/faq/4.jpg',
      post: 'UX Design',
      desc: "A Web Designing course belongs to the field of Computer Science and IT. It enables students to learn.",
      date: 'Jan 18, 2023',
   }
]


export const FaqTopPart = [
   {
      title: 'Articles',
      colClass: 'box-col-4',
      dace: "How little experience or technical knowledge you currently have. The web is a very big place, and if you are the typical internet user, you probably visit several websites every day.",
      icon: 'file-text'
   },
   {
      title: 'Knowledgebase',
      colClass: 'col-md-6 box-col-4',
      dace: "A Website Designing course enables learners to use essential designing and programming tools required to do the job. The curriculum is a blend of various themes.",
      icon: 'book-open'
   },
   {
      title: 'Support',
      colClass: 'col-md-6 box-col-4',
      dace: "The customer support industry is renaissance. Customer support as a specialty is coming into its own, offering companies a competitive advantage that’s difficult to copy.",
      icon: 'aperture'
   }
]

export const quickAnsQue = [
   {
      ican: 'help-circle',
      title: 'Integrating WordPress with Your Website?',
      description: 'How you approach this process will depend on which web host you use. For example, a lot of hosting providers use cPanel, which includes an option to set up subdomains with just a few clicks.'
   },
   {
      ican: 'help-circle',
      title: 'WordPress Site Maintenance ?',
      description: 'We’ve just published a detailed on how to backup your WordPress website, however, if you’re in a hurry, here’s a quick solution.'
   },
   {
      ican: 'help-circle',
      title: 'Meta Tags in WordPress ?',
      description: 'Manually adding meta tags in WordPress is relatively simple. For this demo, we’ll use the example from the WordPress Codex. Imagine you’re Harriet Smith, a veterinarian who blogs about their animal stories on WordPress.'
   },
   {
      ican: 'help-circle',
      title: 'WordPress in Your Language ?',
      description: 'As of version 4.0, you can have WordPress automatically install the language of your choice during the installation process.'
   },
]

export const articlesAndVideos = [
   {
      id: 1,
      class: 'col-md-6',
      icon: 'codepen',
      title: 'Article Base Video',
      desc: ' The web is a very big place, and if you are the typical internet user.'
   },
   {
      id: 2,
      class: 'col-md-6',
      title: 'Knows your sources',
      icon: 'codepen',
      desc: 'A book giving information on many subjects or on many aspects of one subject.'
   },
   {
      id: 3,
      class: 'col-md-6',
      title: 'Sources credible/reliable',
      icon: 'codepen',
      desc: 'Simple demos of frequently asked questions about using the Libraries and information resources'
   },
   {
      id: 4,
      title: 'Validate website',
      icon: 'file-text',
      desc: 'website is the process of ensuring that the pages on the website conform.'
   },
   {
      id: 5,
      title: 'Tailwind Design',
      icon: 'file-text',
      desc: 'Tailwind is so low-level, it never encourages you to design the same site twice.'
   },
   {
      id: 6,
      title: 'Knows your sources',
      icon: 'file-text',
      desc: 'A book giving information on many subjects or on many aspects of one subject.'
   },
]


