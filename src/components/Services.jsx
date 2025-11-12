import React from 'react'
import { motion } from 'framer-motion'
import { Rocket, Zap, Target, Star, Check, Heart } from 'lucide-react'

export default function Services() {
  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      const headerHeight = 80
      const elementPosition = element.offsetTop - headerHeight
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      })
    }
  }

  const services = [
    {
      icon: Rocket,
      title: 'Dropshipping Automatizado',
      description: 'Plataforma completa con integración automática de productos, gestión de pedidos y seguimiento en tiempo real.',
      features: [
        'Catálogo de +1000 productos',
        'Sincronización automática de inventario',
        'Procesamiento de pedidos 24/7',
        'Dashboard analítico avanzado'
      ],
      color: 'from-blue-500 to-cyan-500',
      popular: false
    },
    {
      icon: Zap,
      title: 'Mentoría Personalizada',
      description: 'Acompañamiento completo con expertos en e-commerce para maximizar tus resultados desde el primer día.',
      features: [
        'Sesiones 1 a 1 semanales',
        'Estrategias de marketing digital',
        'Optimización de conversiones',
        'Soporte técnico prioritario'
      ],
      color: 'from-purple-500 to-pink-500',
      popular: true
    },
    {
      icon: Target,
      title: 'Productos Premium',
      description: 'Acceso exclusivo a productos de alta calidad con márgenes superiores y demanda comprobada en el mercado.',
      features: [
        'Productos de ticket medio/alto',
        'Márgenes del 40-70%',
        'Tendencias del mercado',
        'Investigación de nicho'
      ],
      color: 'from-green-500 to-emerald-500',
      popular: false
    }
  ]

  const benefits = [
    'Sin inversión inicial en inventario',
    'Automatización completa del proceso',
    'Soporte técnico 24/7',
    'Entrenamiento especializado',
    'Comunidad de emprendedores',
    'Herramientas de análisis avanzado'
  ]

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-100 to-secondary-100 px-6 py-3 rounded-full text-primary-700 font-medium border border-primary-200 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Star className="h-5 w-5" />
            <span>Nuestros Servicios</span>
          </motion.div>

          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Todo lo que <span className="text-gradient">Necesitas</span> para Triunfar
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ofrecemos una suite completa de herramientas y servicios diseñados específicamente 
            para que tu negocio de dropshipping alcance el éxito desde el primer día.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => {
            const ServiceIcon = service.icon
            return (
              <motion.div
                key={service.title}
                className="relative group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      Más Popular
                    </div>
                  </div>
                )}
                
                <div className={`card-gradient p-8 h-full group-hover:shadow-2xl transition-all duration-300 ${service.popular ? 'ring-2 ring-primary-200 ring-offset-4' : ''}`}>
                  <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <ServiceIcon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-primary-600 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <motion.li
                        key={feature}
                        className="flex items-center space-x-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.2 + featureIndex * 0.1 + 0.3 }}
                        viewport={{ once: true }}
                      >
                        <div className={`w-5 h-5 bg-gradient-to-r ${service.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                          <Check className="h-3 w-3 text-white" />
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <motion.button
                    onClick={scrollToContact}
                    className="w-full btn-primary group-hover:shadow-xl"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Comenzar Ahora
                  </motion.button>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Benefits Section */}
        <motion.div
          className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-3xl p-12 text-white relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 20% 80%, rgba(255,255,255,0.2) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.2) 0%, transparent 50%)'
            }}></div>
          </div>

          <div className="relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <motion.div
                  className="flex items-center space-x-3 mb-6"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <Heart className="h-8 w-8" />
                  <h3 className="text-3xl lg:text-4xl font-bold">
                    ¿Por qué Elegir OtakusRM?
                  </h3>
                </motion.div>
                
                <motion.p
                  className="text-xl opacity-90 mb-8"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  No somos solo una plataforma, somos tu socio estratégico para el éxito en el mundo del e-commerce.
                </motion.p>

                <motion.button
                  onClick={scrollToContact}
                  className="bg-white text-primary-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary-50 hover:shadow-xl transition-all duration-300"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Iniciar Mi Negocio
                </motion.button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.15)' }}
                  >
                    <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
            ¿Listo para <span className="text-gradient">Comenzar tu Transformación</span>?
          </h3>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Miles de emprendedores ya están construyendo sus imperios digitales. 
            Es tu momento de unirte a la revolución del dropshipping.
          </p>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            <motion.button
              onClick={scrollToContact}
              className="btn-primary text-lg px-10 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Comenzar Gratis Ahora
            </motion.button>
            
            <motion.button
              onClick={() => window.open('https://www.youtube.com/watch?v=E9EbZN8nCDw', '_blank')}
              className="btn-secondary text-lg px-10 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Ver Testimonio
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}