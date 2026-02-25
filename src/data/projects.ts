import { 
  Cpu, 
  Gamepad2, 
  Heart, 
  Train, 
  Sword, 
  Gamepad, 
  Code2, 
  Zap, 
  Box,
  Car,
  Ghost
} from "lucide-react";

export type Category = "all" | "software" | "hardware";

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: any;
  tags: string[];
  category: "software" | "hardware";
  image?: string;
  githubUrl?: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "pappas-delivery",
    image: "/pappas.png",
    title: "Pappa's Delivery Service",
    shortDescription: "Jogo de plataforma 2D com física e momentum feito em 7 dias para a Brackeys Game Jam 2026.",
    description: "Desenvolvido em 7 dias para a Brackeys Game Jam 2026.1 que tinha o tema de Strange Places. O foco principal foi o desenvolvimento de um projeto organizado e profissional (que infelizmente não se manteve até o final por causa do curto tempo) com uma mecânica de equilíbrio baseado em momentum e física 2D customizada. O jogador entra no papel de um entregador que tem o trabalho de ir até clientes que moram em lugares diferentes, utilizando mecânicas de slide, crouch e wall jump ele deve desviar dos inimigos e armadilhas para conseguir fazer a entrega para seu cliente.",
    icon: Gamepad,
    tags: ["Unity", "C#", "Dotween", "Game Design"],
    category: "software",
    githubUrl: "https://github.com/Curto-Circuito-2026/strange-place",
  },
  {
    slug: "artuino-uno",
    image: "/artuino.png",
    title: "Artuino UNO",
    shortDescription: "Placa de microcontrolador Open Hardware 100% compatível com Arduino UNO.",
    description: "Projeto de hardware feito do zero utilizando KiCad. Baseado no Arduino UNO, o projeto incluiu o design do circuito de alimentação, comunicação USB via CH340G e roteamento de trilhas e filtros capacitivos seguindo boas práticas de eletrônica. Após os testes serem feitos, a placa foi mandada para fabricação profissional na JLPCB.",
    icon: Cpu,
    tags: ["KiCad", "Eletrônica", "Hardware", "ATmega328P"],
    category: "hardware",
    githubUrl:"https://github.com/ArthurPalladino/artuino_uno"
  },
  {
    slug: "mais-sangue",
    title: "Mais Sangue",
    shortDescription: "Sistema Full Stack de gestão de doação de sangue com sensor biométrico.",
    description: "Um projeto full-stack feito por mim em 7 dias. Desenvolvido com C# (API para versão mobile) e Python (API para versão desktop) no back-end e React Native no front-end. O sistema integra um sensor de impressão digital que se comunica por serial para autenticação de doadores, conectando hemocentros e usuários via API REST para  ter acesso ao histórico.",
    icon: Heart,
    tags: ["C#", "Python", "React Native", "Arduino"],
    category: "software",
    githubUrl: "https://github.com/ArthurPalladino/mais-sangue"
  },
  {
    slug: "nothing-wrong-theater",
    image: "/teatro.png",
    title: "Nothing Can Go Wrong At Theater",
    shortDescription: "Jogo de ritmo criado em 7 dias para a Brackeys Game Jam 2025.",
    description: "Um jogo de ritmo onde o jogador assume o papel de um diretor de teatro tentando impedir o desastre no palco. Desenvolvido em Unity com foco em animações via DOTween e lógica de timing seguindo o ritmo das músicas. Toda a arte e programação foram feitas em apenas 7 dias.",
    icon: Gamepad,
    tags: ["Unity", "C#", "DOTween", "Game Design"],
    category: "software",
    githubUrl: "https://github.com/ArthurPalladino/nothing-can-go-wrong/tree/main/Nothin Can Go Wrong", 
  },
  {
    slug: "gigantes-de-mdf",
    title: "Gigantes de MDF",
    shortDescription: "Carrinho de batalha autônomo com firmware em C.",
    description: "Robô de combate autônomo projetado para competições. Com o firmware feito 100% em C para o ATmega328P, sem bibliotecas prontas de Arduino, garantindo controle total sobre PWM, interrupções e sensores de proximidade.",
    icon: Car,
    tags: ["C", "Robótica", "Firmware", "Eletrônica", "PCB Design", "Timer", "PWM"],
    category: "hardware",
    githubUrl:"https://github.com/ArthurPalladino/ferrorama-automatizado"
  },
  {
    slug: "pokemon-clone",
    image: "/pokemon.png",
    title: "Pokémon Clone Unity",
    shortDescription: "Recriação dos sistemas clássicos de Pokémon para estudo de lógica.",
    description: "Projeto educacional focado em sistemas de batalha por turnos, sistema de status (queimado, envenenado), encontros aleatórios em grids e inteligência artificial básica de NPCs. Excelente exercício de arquitetura de código em C#.",
    icon: Gamepad,
    tags: ["Unity", "C#", "Tilemap", "DoTween"],
    category: "software",
    githubUrl: "https://github.com/ArthurPalladino/pokemon-clone-unity",
  },
  {
    slug: "projeto-ra-tim-bum",
    title: "Projeto Rá-Tim-Bum",
    shortDescription: "Automação temática de halloween com Arduino",
    description: "Projeto de automação inspirado no Halloween. Utiliza uma reação em cadeia monitorada por sensores LDR e fim de curso, controlando motores e displays LCD via Arduino.",
    icon: Ghost,
    tags: ["C++","Arduino", "Eletrônica", "Sensores Analógicos e Digitais"],
    category: "hardware",
    demoUrl:"https://www.youtube.com/watch?v=mgox3dijVtQ"
  },
  {
    slug: "ferrorama-automatizado",
    image: "/ferrorama.png",
    title: "Ferrorama Automatizado",
    shortDescription: "Automação industrial aplicada a sistemas ferroviários em miniatura.",
    description: "Controle preciso de velocidade via PWM e detecção de posição com sensores infravermelhos. O projeto simula uma malha de controle industrial, utilizando comunicação serial para monitoramento e lógica de segurança operacional.",
    icon: Train,
    tags: ["C", "Assembly", "Firmware", "Eletrônica", "PCB Design", "Timer", "PWM"],
    category: "hardware",
    githubUrl:"https://github.com/ArthurPalladino/ferrorama-automatizado"
  }
];