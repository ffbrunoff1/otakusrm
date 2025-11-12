import React from 'react'
import { motion } from 'framer-motion'
import { Zap, Heart, Phone, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToSection = (elementId) => {
    const element = document.getElementById(elementId.replace('#', ''))
    if (element) {
      const headerHeight = 80
      const elementPosition = element.offsetTop - headerHeight
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      })
    }
  }

  const menuLinks = [
    { name: 'Inicio', href: '#hero' },
    { name: 'Nosotros', href: '#about' },
    { name: 'Servicios', href: '#services' },
    { name: 'Contacto', href: '#contact' }
  ]

  const services = [
    'Dropshipping Automatizado',
    'Mentoría Personalizada', 
    'Productos Premium',
    'Soporte 24/7'
  ]

  const contactInfo = [
    {
      icon: Phone,
      text: '(61) 98209-8060',
      action: () => window.open('tel:+5561982098060', '_self')
    },
    {
      icon: Mail,
      text: 'contacto@otakusrm.com',
      action: () => window.open('mailto:contacto@otakusrm.com', '_self')
    }
  ]

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden pb-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(139, 92, 246, 0.2) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(139, 92, 246, 0.2) 0%, transparent 50%)'
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-4 gap-12 py-16">
          {/* Brand Section */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="flex items-center space-x-3 mb-6"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <div className="p-3 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl shadow-xl">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold">OtakusRM</h3>
            </motion.div>
            
            <p className="text-gray-300 leading-relaxed mb-6">
              Revolucionamos el dropshipping con tecnología avanzada y soporte personalizado. 
              Tu éxito digital comienza aquí.
            </p>

            <motion.div
              className="flex items-center space-x-2 text-primary-400"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Heart className="h-5 w-5 text-red-400" />
              <span className="text-sm">Hecho con pasión en Brasil</span>
            </motion.div>
          </motion.div>

          {/* Navigation Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-bold mb-6 text-primary-400">Navegación</h4>
            <ul className="space-y-3">
              {menuLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.4 }}
                  viewport={{ once: true }}
                >
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-300 hover:translate-x-2 transform inline-block"
                  >
                    {link.name}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-bold mb-6 text-primary-400">Servicios</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <motion.li
                  key={service}
                  className="text-gray-300 hover:text-white transition-colors duration-300"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.6 }}
                  viewport={{ once: true }}
                >
                  <span className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                    <span>{service}</span>
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-bold mb-6 text-primary-400">Contacto</h4>
            <div className="space-y-4">
              {contactInfo.map((contact, index) => {
                const ContactIcon = contact.icon
                return (
                  <motion.button
                    key={contact.text}
                    onClick={contact.action}
                    className="flex items-center space-x-3 text-gray-300 hover:text-primary-400 transition-all duration-300 group w-full text-left"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2 + 0.8 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 5 }}
                  >
                    <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                      <ContactIcon className="h-4 w-4" />
                    </div>
                    <span>{contact.text}</span>
                  </motion.button>
                )
              })}
            </div>

            <motion.div
              className="mt-8 p-4 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-xl border border-primary-500/30"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 1 }}
              viewport={{ once: true }}
            >
              <p className="text-sm text-center text-gray-300">
                <strong className="text-primary-400">¿Necesitas ayuda?</strong>
                <br />
                Nuestro equipo está disponible 24/7
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          className="border-t border-gray-700 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
              <motion.p
                className="text-gray-400 text-sm"
                whileHover={{ scale: 1.05 }}
              >
                © {currentYear} OtakusRM. Todos los derechos reservados.
              </motion.p>
              
              <motion.div
                className="flex items-center space-x-1 text-sm text-gray-400"
                whileHover={{ scale: 1.05 }}
              >
                <span>Criado com</span>
                <motion.a
                  href="https://papum.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-400 hover:text-primary-300 transition-colors italic font-medium"
                  whileHover={{ scale: 1.1 }}
                >
                  Papum
                </motion.a>
              </motion.div>
            </div>

            <motion.div
              className="flex items-center space-x-6"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              viewport={{ once: true }}
            >
              <button
                onClick={() => scrollToSection('#hero')}
                className="text-gray-400 hover:text-primary-400 transition-all duration-300 text-sm hover:scale-105"
              >
                Política de Privacidad
              </button>
              <button
                onClick={() => scrollToSection('#hero')}
                className="text-gray-400 hover:text-primary-400 transition-all duration-300 text-sm hover:scale-105"
              >
                Términos de Servicio
              </button>
            </motion.div>
          </div>

          {/* Decorative Line */}
          <motion.div
            className="mt-8 h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent rounded-full opacity-30"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            viewport={{ once: true }}
          />
        </motion.div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 right-10 w-20 h-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full opacity-10 animate-float"></div>
      <div className="absolute bottom-20 left-10 w-16 h-16 bg-gradient-to-r from-secondary-500 to-primary-500 rounded-full opacity-10 animate-float" style={{ animationDelay: '3s' }}></div>
    </footer>
  )
}