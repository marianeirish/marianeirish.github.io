import {
  Phone,
  Mail,
  Cat,
  LineChartIcon,
} from "lucide-react";

const contacts = [
  {
    title: "Phone",
    value: "+63 977 752 0658",
    link: "tel:+639777520658",
    icon: Phone,
  },
  {
    title: "Email",
    value: "marianeirish004@gmail.com",
    link: "mailto:marianeirish004@gmail.com",
    icon: Mail,
  },
  {
    title: "GitHub",
    value: "github.com/marianeirish",
    link: "https://github.com/marianeirish",
    icon: Cat,
  },
  {
    title: "LinkedIn",
    value: "linkedin.com/in/de-la-cruz-mariane-irish-c-a91541382",
    link: "https://www.linkedin.com/in/de-la-cruz-mariane-irish-c-a91541382/",
    icon: LineChartIcon,
  },
];

function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#0B0A12] text-white py-32 px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center">

          <p className="text-pink-400 uppercase tracking-[0.3em]">
            Get In Touch
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Let's <span className="text-pink-500">Connect</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Thank you for visiting my portfolio!
          </p>

        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">

          {contacts.map((contact) => {

            const Icon = contact.icon;

            return (

              <a
                key={contact.title}
                href={contact.link}
                target={
                  contact.title === "LinkedIn" || contact.title === "GitHub"
                    ? "_blank"
                    : undefined
                }
                rel="noopener noreferrer"
                className="bg-[#14131D] border border-pink-500/20 rounded-3xl p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-pink-500 hover:shadow-[0_0_35px_rgba(236,72,153,0.25)]"
              >

                <Icon
                  size={40}
                  className="mx-auto text-pink-500"
                />

                <h3 className="mt-5 text-xl font-semibold">
                  {contact.title}
                </h3>

                <p className="mt-3 text-gray-400 text-sm break-words">
                  {contact.value}
                </p>

              </a>

            );

          })}

        </div>

      </div>
    </section>
  );
}

export default Contact;