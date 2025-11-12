import React from 'react'
import { motion } from 'framer-motion'
import { Target, Rocket, Heart, Zap } from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Enfoque Estratégico',
      description: 'Analizamos el mercado para identificar las mejores oportunidades de negocio y productos con alta demanda.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Rocket,
      title: 'Innovación Constante',
      description: 'Utilizamos las últimas tecnologías en automatización y análisis de datos para optimizar tu negocio.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Heart,
      title: 'Compromiso Total',
      description: 'Tu éxito es nuestro éxito. Estamos comprometidos a brindarte el mejor soporte y resultados excepcionales.',
      color: 'from-red-500 to-rose-500'
    },
    {
      icon: Zap,
      title: 'Resultados Rápidos',
      description: 'Implementamos estrategias probadas que generan resultados tangibles desde el primer día de operación.',
      color: 'from-yellow-500 to-orange-500'
    }
  ]

  const stats = [
    { number: '1000+', label: 'Productos Disponibles' },
    { number: '98%', label: 'Satisfacción Cliente' },
    { number: '24/7', label: 'Soporte Técnico' },
    { number: '500+', label: 'Emprendedores Activos' }
  ]

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-white via-primary-50 to-secondary-50">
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
            <Heart className="h-5 w-5" />
            <span>Quiénes Somos</span>
          </motion.div>

          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            <span className="text-gradient">Revolucionamos</span> el Dropshipping
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            En OtakusRM combinamos pasión por la tecnología con experiencia en e-commerce para crear 
            la plataforma de dropshipping más avanzada del mercado. Nuestra misión es democratizar 
            el acceso al comercio electrónico exitoso.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center group"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 + 0.4 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="card-gradient p-6 group-hover:shadow-xl transition-all duration-300">
                <div className="text-3xl lg:text-4xl font-bold text-gradient mb-2">
                  {stat.number}
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const ValueIcon = value.icon
            return (
              <motion.div
                key={value.title}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.5 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="card-gradient p-8 h-full group-hover:shadow-xl transition-all duration-300">
                  <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <ValueIcon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-primary-600 transition-colors">
                    {value.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                  
                  {/* Decorative Elements */}
                  <div className="mt-6 flex space-x-2">
                    <div className={`w-8 h-1 bg-gradient-to-r ${value.color} rounded-full group-hover:w-12 transition-all duration-300`}></div>
                    <div className="w-2 h-1 bg-gray-300 rounded-full group-hover:bg-gray-400 transition-colors"></div>
                    <div className="w-2 h-1 bg-gray-300 rounded-full group-hover:bg-gray-400 transition-colors"></div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA Section */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-3xl p-12 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: 'radial-gradient(circle at 20% 80%, rgba(255,255,255,0.2) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.2) 0%, transparent 50%)'
              }}></div>
            </div>
            
            <div className="relative z-10">
              <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                ¿Listo para Revolucionar tu Negocio?
              </h3>
              <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                Únete a cientos de emprendedores que ya están transformando sus vidas con OtakusRM
              </p>
              
              <motion.button
                onClick={() => {
                  const element = document.getElementById('contact')
                  if (element) {
                    const headerHeight = 80
                    const elementPosition = element.offsetTop - headerHeight
                    window.scrollTo({
                      top: elementPosition,
                      behavior: 'smooth'
                    })
                  }
                }}
                className="bg-white text-primary-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-primary-50 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Comenzar Mi Transformación
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}