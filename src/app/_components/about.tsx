import Image from 'next/image';
import about1Img from '../../../public/about-1.png';
import about2Img from '../../../public/about-2.png';
import { Check, MapPin, MapPinIcon } from 'lucide-react';
import { WhatsappLogoIcon } from '@phosphor-icons/react/dist/ssr';

export function About() {
  return (
    <section className="bg-[#FDF6ec] py-16">
      <div className="container px-4 mx-auto ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative w-full h-[600px] rounded-3xl overflow-hidden">
              <Image
                src={about1Img}
                alt="Foto do cachorro 1"
                fill
                quality={100}
                className="object-cover hover:scale-110 duration-300"
                priority
              />
            </div>

            <div className="absolute w-40 h-40 right-4 -bottom-8 rounded-lg border-4 overflow-hidden border-white">
              <Image
                src={about2Img}
                alt="Foto do cachorro 2"
                fill
                quality={100}
                priority
              />
            </div>
          </div>

          <div className="space-y-6 mt-16">
            <h2 className="text-4xl font-bold">Sobre</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores,
              tempore ratione aut similique magni fugit, laborum doloribus ut
              incidunt, repellendus quis quam. Facere sed soluta autem odit
              fugit, nobis aliquam. Tempore, corrupti dolorum error similique
              ipsum sunt quia quibusdam dicta! Tempora culpa fuga, laudantium a,
              harum quos ratione, aliquam veritatis velit deleniti assumenda
              consequatur id impedit sequi eaque delectus architecto!
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-2">
                <Check className="text-red-500" />
                Aberto desde 2006
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-red-500" />
                Equipe com mais de 10 veterinários
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-red-500" />
                Qualidade é nossa prioridade
              </li>
            </ul>
            <div className="flex gap-2 ">
              <a
                target="_blank"
                href={`https://wa.me/5511999999999?text=Olá, vi no site sobre Pet Shop e gostaria de mais informações.`}
                className="bg-[#E84C3D] text-white flex items-center justify-center w-fit gap-2 px-4 py-2 rounded-md"
              >
                <WhatsappLogoIcon />
                Contato via WhatsApp
              </a>
              <a
                target="_blank"
                href={`https://www.google.com/maps/place/Praia+do+L%C3%A1zaro/@-23.5042314,-45.1412119,1091m/data=!3m2!1e3!4b1!4m6!3m5!1s0x94cd50b18984eb7b:0xd826bc8caa1bb235!8m2!3d-23.5010158!4d-45.1384757!16s%2Fg%2F11bvtdhpm2?entry=ttu&g_ep=EgoyMDI2MDMxMC4wIKXMDSoASAFQAw%3D%3D`}
                className=" flex items-center justify-center w-fit gap-2 px-4 py-2 rounded-md"
              >
                <MapPin className="w-5 h-5 text-black" />
                Endereço da loja
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
