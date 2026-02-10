"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Calendar,
  TrendingUp,
  DollarSign,
  MapPin,
  Users,
  Globe,
  Search,
  Megaphone,
  FileText,
  Building,
  HandHeart,
  Briefcase,
  Download,
  Phone,
  Mail,
  ChevronRight,
  Factory,
  Shirt,
  Sun,
  Monitor,
  GraduationCap,
  Camera,
  Truck,
  ArrowRight,
  Star,
  Award,
  Target,
  GlobeIcon,
  Instagram,
  Facebook,
  Linkedin,
} from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import Image from "next/image"

// Counter Animation Component
function AnimatedCounter({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      setCount(Math.floor(progress * end))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export default function InvestBiharLanding() {
  const [isVisible, setIsVisible] = useState(false)
  const [showAllServices, setShowAllServices] = useState(false)
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes in seconds
  const [showError, setShowError] = useState(true)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/95 border-b border-gray-200/50 shadow-lg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 lg:space-x-15">
              <div className="flex items-center">
                <Image
                  src="/invest-bihar-logo.png"
                  alt="Invest in Bihar Logo"
                  width={180}
                  height={60}
                  className="h-8 sm:h-10 lg:h-12 w-auto"
                  priority={true}
                />
              </div>
              <nav className="hidden lg:flex space-x-4 xl:space-x-6">
                <Link
                  href="#"
                  className="text-sm xl:text-base text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-105"
                >
                  Home
                </Link>
                <Link
                  href="#sectors"
                  className="text-sm xl:text-base text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-105"
                >
                  Investible Sectors
                </Link>
                <Link
                  href="#policies"
                  className="text-sm xl:text-base text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-105"
                >
                  Policies
                </Link>
                <Link
                  href="#services"
                  className="text-sm xl:text-base text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-105"
                >
                  Services
                </Link>
                <Link
                  href="#resources"
                  className="text-sm xl:text-base text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-105"
                >
                  Resources
                </Link>
                <Link
                  href="#contact"
                  className="text-sm xl:text-base text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-105"
                >
                  Contact
                </Link>
              </nav>
            </div>
            <Link href="https://calendly.com/caabhisheksagar/30min" target="_blank" rel="noopener noreferrer">
              <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-xs sm:text-sm px-3 sm:px-4 py-2 border-0 relative z-10">
                <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">BOOK AN APPOINTMENT</span>
                <span className="sm:hidden">BOOK</span>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Error Popup */}
      {showError && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 max-w-sm w-full animate-pulse">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900">Error Alert</h3>
            </div>
            <p className="text-gray-600 mb-6 text-sm sm:text-base">
              Something went wrong. Please check your connection and try again.
            </p>
            <button
              onClick={() => setShowError(false)}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 sm:py-3 rounded-lg transition-colors duration-300"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Timer Display */}
      <div className="fixed top-20 sm:top-24 left-1/2 transform -translate-x-1/2 z-30 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl px-6 sm:px-8 py-4 sm:py-5 border border-gray-200">
        <div className="text-center">
          <p className="text-gray-600 text-xs sm:text-sm font-medium mb-2">Time Remaining</p>
          <div className="text-2xl sm:text-3xl font-bold text-blue-600">
            {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
          </div>
        </div>
      </div>

      {/* Hero Section - Hidden */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-20 hidden">
        {/* Background with animated gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900">
          <div className="absolute inset-0 bg-[url('/cityscape-twilight.png')] bg-cover bg-center opacity-70"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
        </div>

        {/* Floating elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 sm:w-64 sm:h-64 lg:w-96 lg:h-96 bg-indigo-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div
            className={`max-w-6xl mx-auto text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            {/* Glassmorphism card for hero content */}
            <div className="backdrop-blur-sm bg-white/5 rounded-2xl sm:rounded-3xl border border-white/20 shadow-2xl p-4 sm:p-6 lg:p-8 xl:p-12 mb-6 sm:mb-8 opacity-100">
              <div className="inline-flex items-center space-x-2 bg-orange-500/20 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-4 sm:mb-6 border border-orange-300/30">
                <Star className="w-3 h-3 sm:w-4 sm:h-4 text-orange-400" />
                <span className="text-orange-100 text-xs sm:text-sm font-medium">India's Fastest Growing State</span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold mb-4 sm:mb-6 text-white leading-tight">
                INVEST IN BIHAR: STARTUP &
                <br />
                <span className="bg-gradient-to-r from-orange-400 via-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  BUSINESS OPPORTUNITIES
                </span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl mb-6 sm:mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed px-2">
                Premier Bihar Investment Consultant for Startup Registration, GST Registration & Business Setup
                <br />
                <span className="text-xs sm:text-sm md:text-base lg:text-lg text-blue-200">
                  Expert guidance for BIADA land, government schemes, and investment ideas in Bihar
                </span>
              </p>

              {/* Animated statistics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8 lg:mb-10">
                <div className="backdrop-blur-md bg-white/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 group">
                  <TrendingUp className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-orange-400 mb-2 sm:mb-3 mx-auto group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-white mb-1">
                    <AnimatedCounter end={7} suffix=".1%" />
                  </div>
                  <div className="text-xs sm:text-sm text-blue-200">GSDP Growth (FY25)</div>
                </div>

                <div className="backdrop-blur-md bg-white/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 group">
                  <DollarSign className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-orange-400 mb-2 sm:mb-3 mx-auto group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-white mb-1">
                    ₹<AnimatedCounter end={120000} />+ Cr
                  </div>
                  <div className="text-xs sm:text-sm text-blue-200">Investments Grounded</div>
                </div>

                <div className="backdrop-blur-md bg-white/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 group">
                  <MapPin className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-orange-400 mb-2 sm:mb-3 mx-auto group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-base sm:text-lg lg:text-xl xl:text-2xl font-bold text-white mb-1">Gateway</div>
                  <div className="text-xs sm:text-sm text-blue-200">to Nepal & Bangladesh</div>
                </div>

                <div className="backdrop-blur-md bg-white/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 group">
                  <Users className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-orange-400 mb-2 sm:mb-3 mx-auto group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-white mb-1">
                    <AnimatedCounter end={58} />%
                  </div>
                  <div className="text-xs sm:text-sm text-blue-200">Population under 25</div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
                <Link href="https://calendly.com/caabhisheksagar/30min" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-2xl hover:shadow-orange-500/25 transition-all duration-300 hover:scale-105 text-sm sm:text-base lg:text-lg px-6 sm:px-8 py-3 sm:py-4"
                  >
                    <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    BOOK AN APPOINTMENT
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-2 border-white bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-all duration-300 hover:scale-105 text-sm sm:text-base lg:text-lg px-6 sm:px-8 py-3 sm:py-4 text-gray-900 hover:text-gray-800"
                >
                  Explore Opportunities
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-2 sm:h-3 bg-white/50 rounded-full mt-1.5 sm:mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Key Highlights - Hidden */}
      <section className="py-12 sm:py-16 lg:py-20 relative hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <div className="inline-flex items-center space-x-2 bg-blue-100 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-3 sm:mb-4">
              <Award className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600" />
              <span className="text-blue-800 text-xs sm:text-sm font-medium">Key Highlights</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Why Invest in Bihar? Top Investment Ideas & Opportunities
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Discover compelling investment ideas in Bihar with expert business consultant support and government
              schemes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            <div className="group">
              <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 p-4 sm:p-6 lg:p-8 h-full">
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-4 sm:mb-6">
                  <div className="p-2 sm:p-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl sm:rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <TrendingUp className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">Fast Growth</h3>
                    <div className="w-8 sm:w-10 lg:w-12 h-0.5 sm:h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full mt-1"></div>
                  </div>
                </div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-600 mb-2">7.1% GSDP Growth</div>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  Projected in FY 2024-25, positioning Bihar as a key driver of India's economic engine with sustained
                  momentum.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 p-4 sm:p-6 lg:p-8 h-full">
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-4 sm:mb-6">
                  <div className="p-2 sm:p-3 bg-gradient-to-r from-green-500 to-green-600 rounded-xl sm:rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <DollarSign className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">Strong Investment Base</h3>
                    <div className="w-8 sm:w-10 lg:w-12 h-0.5 sm:h-1 bg-gradient-to-r from-green-500 to-green-600 rounded-full mt-1"></div>
                  </div>
                </div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-green-600 mb-2">₹1.2 Lakh Cr+</div>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  Investments already grounded with MSMEs and new-age industries experiencing rapid growth across
                  sectors.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 p-4 sm:p-6 lg:p-8 h-full">
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-4 sm:mb-6">
                  <div className="p-2 sm:p-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl sm:rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">Strategic Location</h3>
                    <div className="w-8 sm:w-10 lg:w-12 h-0.5 sm:h-1 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full mt-1"></div>
                  </div>
                </div>
                <div className="text-xl font-bold text-purple-600 mb-2">Gateway to South Asia</div>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  Prime access to Nepal, Bangladesh, and Eastern India via Eastern Freight Corridor and modern
                  infrastructure.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 p-4 sm:p-6 lg:p-8 h-full">
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-4 sm:mb-6">
                  <div className="p-2 sm:p-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl sm:rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <Users className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">Youthful Workforce</h3>
                    <div className="w-8 sm:w-10 lg:w-12 h-0.5 sm:h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mt-1"></div>
                  </div>
                </div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-orange-600 mb-2">58% under 25</div>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  Dynamic talent pool skilled in IT, Agritech, Manufacturing, and Services with continuous upskilling
                  initiatives.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 p-4 sm:p-6 lg:p-8 h-full">
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-4 sm:mb-6">
                  <div className="p-2 sm:p-3 bg-gradient-to-r from-red-500 to-red-600 rounded-xl sm:rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <Globe className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">Rising Exports</h3>
                    <div className="w-8 sm:w-10 lg:w-12 h-0.5 sm:h-1 bg-gradient-to-r from-red-500 to-red-600 rounded-full mt-1"></div>
                  </div>
                </div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-red-600 mb-2">22% YoY Growth</div>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  Impressive export growth in FY 2023-24, specializing in Agro, Leather, Textile, and Engineering
                  products.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 p-4 sm:p-6 lg:p-8 h-full">
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-4 sm:mb-6">
                  <div className="p-2 sm:p-3 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-xl sm:rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <Target className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">Business Friendly</h3>
                    <div className="w-8 sm:w-10 lg:w-12 h-0.5 sm:h-1 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full mt-1"></div>
                  </div>
                </div>
                <div className="text-xl font-bold text-indigo-600 mb-2">#1 in Eastern Region</div>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  Leading in Ease of Doing Business with streamlined processes and investor-friendly policies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investible Sectors - Hidden */}
      <section id="sectors" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-blue-100 rounded-full px-4 py-2 mb-4">
              <Factory className="w-4 h-4 text-blue-600" />
              <span className="text-blue-800 text-sm font-medium">Investment Opportunities</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Investment Ideas in Bihar - Explore Profitable Sectors
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              High-potential investment opportunities in Bihar with startup support and government incentives
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
            {[
              {
                icon: Factory,
                title: "Food Processing",
                desc: "Cold chains, mega food parks",
                color: "from-green-500 to-green-600",
              },
              {
                icon: Shirt,
                title: "Textiles & Leather",
                desc: "Garment hubs, leather goods",
                color: "from-purple-500 to-purple-600",
              },
              {
                icon: Sun,
                title: "Renewable Energy",
                desc: "Solar parks, biomass clusters",
                color: "from-yellow-500 to-orange-500",
              },
              {
                icon: Monitor,
                title: "Information Technology",
                desc: "IT Parks, Digital Infrastructure",
                color: "from-blue-500 to-blue-600",
              },
              {
                icon: GraduationCap,
                title: "Education & Skilling",
                desc: "EdTech, vocational hubs",
                color: "from-indigo-500 to-indigo-600",
              },
              {
                icon: Camera,
                title: "Tourism & Heritage",
                desc: "Spiritual circuits, eco-tourism",
                color: "from-pink-500 to-pink-600",
              },
              {
                icon: Truck,
                title: "Warehousing & Logistics",
                desc: "Multi-modal hubs, dry ports",
                color: "from-gray-500 to-gray-600",
              },
              {
                icon: Building,
                title: "Manufacturing",
                desc: "Industrial parks, SEZs",
                color: "from-red-500 to-red-600",
              },
            ].map((sector, index) => (
              <div key={index} className="group">
                <div className="backdrop-blur-xl bg-white/70 rounded-2xl border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 p-6 h-full">
                  <div
                    className={`p-3 bg-gradient-to-r ${sector.color} rounded-xl mb-4 w-fit group-hover:scale-110 transition-transform duration-300`}
                  >
                    <sector.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{sector.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{sector.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              View All Sectors
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Latest Updates - Hidden */}
      <section className="py-20 hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Investment Opportunity Card */}
            <div className="backdrop-blur-xl bg-gradient-to-br from-blue-600/90 to-indigo-800/90 rounded-3xl border border-white/20 shadow-2xl p-8 text-white">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-white/20 rounded-lg">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold">Investment Opportunity</h3>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-blue-100">Strategic location with access to Nepal, Bangladesh and Eastern India</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-blue-100">Abundant resources and skilled workforce ready for deployment</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-blue-100">Government support with attractive incentives and policy framework</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-blue-100">Emerging sectors like IT, Food Processing, and Renewable Energy</p>
                </div>
              </div>

              <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                Learn More
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {/* Latest Updates */}
            <div>
              <div className="flex items-center space-x-3 mb-8">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">Latest Updates</h3>
              </div>

              <div className="space-y-6">
                {[
                  {
                    title: "₹5,000 Cr Agro-Industrial Corridor Launched",
                    date: "28 July 2025",
                    desc: "Major infrastructure development for agricultural processing and value addition",
                    color: "border-l-blue-500",
                  },
                  {
                    title: "Mega Textile Park Approved (PM MITRA) - Bhagalpur",
                    date: "20 July 2025",
                    desc: "Boosting textile manufacturing capabilities with world-class infrastructure",
                    color: "border-l-green-500",
                  },
                  {
                    title: "India-Nepal Trade Zone to be Operational by 2026",
                    date: "14 July 2025",
                    desc: "Enhanced cross-border trade opportunities and economic cooperation",
                    color: "border-l-purple-500",
                  },
                  {
                    title: "Bihar #1 in Ease-of-Doing-Business (Eastern Region)",
                    date: "10 July 2025",
                    desc: "Recognition for business-friendly policies and administrative reforms",
                    color: "border-l-orange-500",
                  },
                ].map((update, index) => (
                  <div key={index} className="group">
                    <div
                      className={`backdrop-blur-xl bg-white/70 rounded-2xl border-l-4 ${update.color} border-r border-t border-b border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-102 p-6`}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                          {update.title}
                        </h4>
                        <Badge variant="secondary" className="bg-gray-100 text-gray-600">
                          {update.date}
                        </Badge>
                      </div>
                      <p className="text-gray-600 text-sm mb-3 leading-relaxed">{update.desc}</p>
                      <Link
                        href="#"
                        className="text-blue-600 text-sm hover:text-blue-800 transition-colors duration-300 flex items-center"
                      >
                        Know More
                        <ArrowRight className="w-3 h-3 ml-1" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services - Hidden */}
      <section id="services" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-blue-50 hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <div className="inline-flex items-center space-x-2 bg-blue-100 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-3 sm:mb-4">
              <Briefcase className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600" />
              <span className="text-blue-800 text-xs sm:text-sm font-medium">Our Services</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Bihar Investment Consultant - Complete Business Setup Services
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Startup registration, GST registration, ITR filing, trademark search & BIADA land assistance in Bihar
            </p>
          </div>

          {/* Core Services - Always Visible */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12">
            {[
              {
                icon: Search,
                title: "Startup Registration Bihar",
                desc: "Complete startup registration services in Bihar including company incorporation, startup India registration, and business licensing support.",
                color: "from-blue-500 to-blue-600",
              },
              {
                icon: Megaphone,
                title: "GST Registration & ITR Filing",
                desc: "Expert GST registration services, ITR filing assistance, and ongoing tax compliance support for Bihar businesses.",
                color: "from-green-500 to-green-600",
              },
              {
                icon: FileText,
                title: "BIADA Land & Government Schemes",
                desc: "BIADA land acquisition support, government schemes guidance, and Bihar investment scheme consultation services.",
                color: "from-purple-500 to-purple-600",
              },
              {
                icon: Building,
                title: "Business Consultant Bihar",
                desc: "End-to-end business consultation for establishing business in Bihar including location analysis and regulatory clearances.",
                color: "from-orange-500 to-orange-600",
              },
              {
                icon: HandHeart,
                title: "Trademark Search & IP Services",
                desc: "Comprehensive trademark search, registration services, and intellectual property protection for Bihar startups and businesses.",
                color: "from-red-500 to-red-600",
              },
            ].map((service, index) => (
              <div key={index} className="group">
                <div className="backdrop-blur-xl bg-white/70 rounded-2xl sm:rounded-3xl border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 p-4 sm:p-6 lg:p-8 h-full text-center">
                  <div
                    className={`p-3 sm:p-4 bg-gradient-to-r ${service.color} rounded-xl sm:rounded-2xl w-fit mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <service.icon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 sm:mb-4">{service.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{service.desc}</p>
                </div>
              </div>
            ))}

            <div className="group cursor-pointer" onClick={() => setShowAllServices(!showAllServices)}>
              <div className="backdrop-blur-xl bg-gray-100 rounded-2xl sm:rounded-3xl border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 p-4 sm:p-6 lg:p-8 h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="p-3 sm:p-4 bg-gradient-to-r from-gray-500 to-gray-600 rounded-xl sm:rounded-2xl w-fit mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                    <ChevronRight
                      className={`w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:w-8 text-white transition-transform duration-300 ${showAllServices ? "rotate-90" : ""}`}
                    />
                  </div>
                  <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-4 sm:px-6 py-2 sm:py-3 pointer-events-none">
                    {showAllServices ? "View Less Services" : "View More Services"}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Expanded Services - Conditionally Visible */}
          <div
            className={`transition-all duration-500 overflow-hidden ${showAllServices ? "max-h-none opacity-100" : "max-h-0 opacity-0"}`}
          >
            {showAllServices && (
              <div className="space-y-8 sm:space-y-12">
                {/* Corporate Services */}
                <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl p-4 sm:p-6 lg:p-8">
                  <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl">
                      <Building className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Corporate Services</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {[
                      "Company Incorporation (Pvt Ltd, LLP, OPC, Section 8, etc.)",
                      "Secretarial Compliances (MCA ROC filings, DIR-3 KYC, etc.)",
                      "Annual Return Filing (MGT-7, AOC-4)",
                      "Shareholder & Board Meeting Assistance",
                      "Corporate Restructuring Support",
                    ].map((service, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm sm:text-base text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Income Tax Services */}
                <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl p-4 sm:p-6 lg:p-8">
                  <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-gradient-to-r from-green-500 to-green-600 rounded-xl">
                      <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Income Tax Related Services</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {[
                      "Business & Individual Tax Filing",
                      "Advance Tax & TDS Compliance",
                      "Capital Gain Tax Planning (including NRI)",
                      "Tax Planning & Savings Advisory",
                      "Tax Audit u/s 44AB",
                      "Representation before Income Tax Authorities",
                      "International Taxation & DTAA Advisory",
                    ].map((service, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm sm:text-base text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* GST Services */}
                <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl p-4 sm:p-6 lg:p-8">
                  <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl">
                      <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800">GST Related Services</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {[
                      "GST Registration & Amendment",
                      "Monthly/Quarterly Return Filing (GSTR-1, 3B, etc.)",
                      "GST Audit (GSTR-9C)",
                      "LUT/Bond for Exporters",
                      "Input Tax Credit Reconciliation & Advisory",
                      "GST Refunds (Export/ITC)",
                      "GST Assessment & Appeal Support",
                    ].map((service, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm sm:text-base text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Audit Services */}
                <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl p-4 sm:p-6 lg:p-8">
                  <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl">
                      <Search className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Audit Services</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {[
                      "Statutory Audit",
                      "Internal Audit",
                      "Tax Audit",
                      "Forensic Audit",
                      "Stock & Inventory Audit",
                      "NGO Audit & Trust Audit",
                      "System & Process Audit",
                    ].map((service, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm sm:text-base text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Other Advisory Services */}
                <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl p-4 sm:p-6 lg:p-8">
                  <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-gradient-to-r from-red-500 to-red-600 rounded-xl">
                      <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Other Advisory Services</h3>
                  </div>

                  <div className="space-y-6">
                    {/* Due Diligence */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-3">Due Diligence</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {["Financial, Legal, and Tax DD", "Vendor Due Diligence", "Start-up Exit Due Diligence"].map(
                          (service, index) => (
                            <div key={index} className="flex items-start space-x-2">
                              <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-sm sm:text-base text-gray-700">{service}</span>
                            </div>
                          ),
                        )}
                      </div>
                    </div>

                    {/* Merger & Acquisition */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-3">Merger & Acquisition</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {["Deal Structuring", "Cross-Border M&A Support", "Business Combination Advisory"].map(
                          (service, index) => (
                            <div key={index} className="flex items-start space-x-2">
                              <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-sm sm:text-base text-gray-700">{service}</span>
                            </div>
                          ),
                        )}
                      </div>
                    </div>

                    {/* Valuation */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-3">Valuation</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {[
                          "Business Valuation (DCF, NAV, Comparable)",
                          "Start-up Valuation",
                          "Valuation under Companies Act & FEMA",
                        ].map((service, index) => (
                          <div key={index} className="flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm sm:text-base text-gray-700">{service}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Other */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-3">Other</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {[
                          "FEMA/RBI Compliance (FDI, ODI, ECB)",
                          "Transfer Pricing Documentation",
                          "Representation in NCLT/NCLAT Cases",
                        ].map((service, index) => (
                          <div key={index} className="flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm sm:text-base text-gray-700">{service}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* DPR & Financial Feasibility Support */}
                <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl p-4 sm:p-6 lg:p-8">
                  <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-xl">
                      <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800">DPR & Financial Feasibility Support</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {[
                      "Business Plan Drafting",
                      "Detailed Project Report (DPR) Preparation",
                      "Viability/Feasibility Studies",
                      "Break-even & ROI Analysis",
                      "Investor Pitch Decks",
                    ].map((service, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm sm:text-base text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Compliance & Regulatory Management */}
                <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl p-4 sm:p-6 lg:p-8">
                  <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-gradient-to-r from-pink-500 to-pink-600 rounded-xl">
                      <Building className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Compliance & Regulatory Management</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {[
                      "Regulatory Filing Calendar (Auto-Reminder Tool)",
                      "Industry-Specific Licenses (FSSAI, ISO, IEC)",
                      "Legal Compliances Tracker (Labor Laws, PF/ESI)",
                      "SEBI, RBI, FEMA Guidance",
                      "NCLT/NCLAT Filing Support",
                    ].map((service, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm sm:text-base text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Startup & MSME Support Cell */}
                <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl p-4 sm:p-6 lg:p-8">
                  <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-gradient-to-r from-teal-500 to-teal-600 rounded-xl">
                      <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Startup & MSME Support Cell</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {[
                      "DPIIT Recognition & Benefits",
                      "MSME Registration",
                      "Subsidy Advisory & Certification",
                      "ESOP Structuring",
                      "Angel/Seed Fund Connect",
                      "Udyam & Udyog Aadhar Support",
                    ].map((service, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm sm:text-base text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Green Investment & ESG Compliance Advisory */}
                <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl p-4 sm:p-6 lg:p-8">
                  <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl">
                      <GlobeIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800">
                      Green Investment & ESG Compliance Advisory
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {[
                      "ESG Audit & Reporting",
                      "Green Project Advisory (Solar, Biogas, EVs)",
                      "Carbon Credit Advisory",
                      "BRSR Reporting (for listed entities)",
                      "CSR Strategy & Compliance",
                    ].map((service, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm sm:text-base text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Investor Digital Toolkit */}
                <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl p-4 sm:p-6 lg:p-8">
                  <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-xl">
                      <Monitor className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Investor Digital Toolkit</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {[
                      "Custom Dashboard to Track Services",
                      "Approval & Incentive Tracker",
                      "Tax & Compliance Calculators",
                      "Investment Readiness Checker",
                      "E-document Locker",
                    ].map((service, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm sm:text-base text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skill Mapping & Talent Pool Access */}
                <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl p-4 sm:p-6 lg:p-8">
                  <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl">
                      <Users className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Skill Mapping & Talent Pool Access</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {[
                      "District-Wise Skilled Labour Reports",
                      "Partnership with Skill Centres",
                      "Access to Apprenticeship Network",
                      "Support for Manpower Planning",
                      "Talent-Industry Bridge Programs",
                    ].map((service, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm sm:text-base text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Other / Customised Support */}
                <div className="backdrop-blur-xl bg-white/60 rounded-2xl sm:rounded-3xl border border-white/20 shadow-xl p-4 sm:p-6 lg:p-8">
                  <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-gradient-to-r from-slate-500 to-slate-600 rounded-xl">
                      <HandHeart className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Other / Customised Support</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {[
                      "Industry-Specific Incentive Mapping",
                      "Investment Facilitation Desk",
                      "Local Partner Identification",
                      "Land Bank Advisory",
                      "Language & Documentation Support (for Intl. clients)",
                    ].map((service, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm sm:text-base text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Additional Sections for National & International Clients */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 text-white">
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-6 sm:mb-8 text-center">
                    🌍 Additional Sections for National & International Clients
                  </h2>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
                    {/* International Investor Desk */}
                    <div className="backdrop-blur-sm bg-white/10 rounded-xl p-4 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-bold mb-4 flex items-center">
                        <GlobeIcon className="w-5 h-5 mr-2" />
                        International Investor Desk
                      </h3>
                      <div className="space-y-2">
                        {[
                          "NRI/Foreign Entity Setup in India",
                          "FDI Route Advisory (Automatic/Government)",
                          "Repatriation Guidance",
                          "Assistance in Consulate / Embassy liaison",
                          "Joint Venture / Franchise Setup",
                        ].map((service, index) => (
                          <div key={index} className="flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-orange-300 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm text-blue-100">{service}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Incentive Discovery Tool */}
                    <div className="backdrop-blur-sm bg-white/10 rounded-xl p-4 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-bold mb-4 flex items-center">
                        <DollarSign className="w-5 h-5 mr-2" />
                        Incentive Discovery Tool
                      </h3>
                      <div className="space-y-2">
                        {[
                          "Central + State Level Subsidies & Incentives",
                          "Auto Eligibility Checker",
                          "Export Promotion & SEZ Benefits",
                          "Plug & Play Scheme Matching Engine",
                        ].map((service, index) => (
                          <div key={index} className="flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-orange-300 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm text-blue-100">{service}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Government Liaison & Single Window Services */}
                    <div className="backdrop-blur-sm bg-white/10 rounded-xl p-4 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-bold mb-4 flex items-center">
                        <Building className="w-5 h-5 mr-2" />
                        Government Liaison & Single Window Services
                      </h3>
                      <div className="space-y-2">
                        {[
                          "State Industrial Promotion Assistance",
                          "Pre-approval Consultation",
                          "Single-Window Clearance Support",
                          "Customised Investor Facilitation Cell",
                        ].map((service, index) => (
                          <div key={index} className="flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-orange-300 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm text-blue-100">{service}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Multilingual & Localisation Support */}
                  <div className="mt-6 sm:mt-8 backdrop-blur-sm bg-white/10 rounded-xl p-4 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-bold mb-4 flex items-center">
                      <GlobeIcon className="w-5 h-5 mr-2" />🌐 Multilingual & Localisation Support
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {[
                        "Documentation in investor's language (English, Hindi, French, etc.)",
                        "Dedicated local support team",
                        "Real-time interpretation for meetings",
                      ].map((service, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-orange-300 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm text-blue-100">{service}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Call to Action */}
                <div className="text-center mt-8 sm:mt-12">
                  <Link href="https://calendly.com/caabhisheksagar/30min" target="_blank" rel="noopener noreferrer">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-2xl hover:shadow-orange-500/25 transition-all duration-300 hover:scale-105 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4"
                    >
                      <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                      BOOK CONSULTATION FOR DETAILED SERVICES
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Knowledge Resources - Hidden */}
      <section id="resources" className="py-20 hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-blue-100 rounded-full px-4 py-2 mb-4">
              <Download className="w-4 h-4 text-blue-600" />
              <span className="text-blue-800 text-sm font-medium">Resources</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Knowledge Resources
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Access comprehensive guides, policies, and reports to make informed investment decisions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Bihar Investment Promotion Policy 2024",
              "State Export Promotion Policy",
              "Budget Highlights 2025-26",
              "Bihar Industrial Infrastructure Map",
              "Ease of Doing Business Reforms Tracker",
            ].map((resource, index) => (
              <div key={index} className="group">
                <div className="backdrop-blur-xl bg-white/70 rounded-2xl border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
                      <Download className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-800 flex-1">{resource}</h3>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-blue-200 text-blue-600 hover:bg-blue-50 transition-all duration-300 bg-transparent"
                  >
                    Download PDF
                    <Download className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ready to Invest CTA - Hidden */}
      <section className="py-20 relative overflow-hidden hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900">
          <div className="absolute inset-0 bg-[url('/placeholder-u8gln.png')] bg-cover bg-center opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 to-blue-800/80"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="backdrop-blur-xl bg-black/20 rounded-3xl border border-white/30 shadow-2xl p-12 text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-orange-500/30 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-orange-300/50">
              <Star className="w-4 h-4 text-orange-300" />
              <span className="text-orange-200 text-sm font-medium">Ready to Start?</span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
              Ready to Start Your Investment Journey in Bihar?
            </h2>
            <p className="text-xl mb-8 text-gray-100 max-w-2xl mx-auto leading-relaxed">
              Connect with Bihar's leading investment consultant for startup registration, business setup, and
              investment opportunities.
              <br />
              <span className="text-lg text-gray-200">Your Bihar investment success story begins here.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="https://calendly.com/caabhisheksagar/30min" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-2xl hover:shadow-orange-500/25 transition-all duration-300 hover:scale-105 text-lg px-8 py-4"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  BOOK AN APPOINTMENT
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white bg-white text-gray-900 hover:bg-gray-100 hover:text-gray-800 transition-all duration-300 hover:scale-105 text-lg px-8 py-4"
              >
                KNOW MORE
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Hidden */}
      <footer id="contact" className="bg-gray-900 text-white py-8 sm:py-12 lg:py-16 hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
            <div className="sm:col-span-2 lg:col-span-2">
              <div className="mb-3 sm:mb-4">
                <Image
                  src="/invest-bihar-logo-white.png"
                  alt="Invest in Bihar - Investment Opportunities in Bihar State"
                  width={300}
                  height={100}
                  className="h-12 sm:h-16 lg:h-20 w-auto"
                />
              </div>
              <p className="text-gray-300 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                Powered by CA Abhishek Sagar
              </p>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 sm:p-2 bg-blue-600 rounded-lg">
                    <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>
                  <span className="text-gray-300 text-sm sm:text-base">Contact Us</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 sm:p-2 bg-blue-600 rounded-lg">
                    <Mail className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>
                  <span className="text-gray-300 text-sm sm:text-base">caabhisheksagar@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 sm:p-2 bg-blue-600 rounded-lg">
                    <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>
                  <span className="text-gray-300 text-sm sm:text-base">Office: Boring Road, Patna Bihar</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Quick Links</h4>
              <div className="space-y-2 sm:space-y-3">
                {["Terms", "Privacy", "Sitemap", "Policies", "Resources"].map((link) => (
                  <Link
                    key={link}
                    href="#"
                    className="block text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 text-sm sm:text-base"
                  >
                    {link}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Get Started</h4>
              <Link href="mailto:Abhishekkumar82673@gmail.com">
                <Button className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 w-full mb-3 sm:mb-4 transition-all duration-300 hover:scale-105 text-sm sm:text-base py-2 sm:py-3">
                  <Mail className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  Contact Us
                </Button>
              </Link>
              <Link href="https://calendly.com/caabhisheksagar/30min" target="_blank" rel="noopener noreferrer">
                <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 w-full mb-3 sm:mb-4 transition-all duration-300 hover:scale-105 text-sm sm:text-base py-2 sm:py-3">
                  <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">BOOK APPOINTMENT</span>
                  <span className="sm:hidden">BOOK</span>
                </Button>
              </Link>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                Ready to explore opportunities? Schedule a consultation with our experts.
              </p>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-6 sm:pt-8">
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
                <p className="text-gray-400 text-xs sm:text-sm">Powered by CA Abhishek Sagar</p>
                <div className="flex items-center space-x-4">
                  <Link
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-pink-400 transition-colors duration-300"
                  >
                    <Instagram className="w-5 h-5" />
                  </Link>
                  <Link
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
                  >
                    <Facebook className="w-5 h-5" />
                  </Link>
                  <Link
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-blue-300 transition-colors duration-300"
                  >
                    <Linkedin className="w-5 h-5" />
                  </Link>
                </div>
              </div>
              <p className="text-gray-400 text-xs sm:text-sm">
                © 2025 Invest In Bihar | All Rights Reserved. Design By{" "}
                <a
                  href="https://www.bluebeammedia.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neon-border"
                >
                  BlueBeamMedia
                </a>
              </p>

              <style jsx>{`
  @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@500&display=swap");

  .neon-border {
    font-family: "Poppins", sans-serif;
    font-weight: 500;
    color: #fff;
    padding: 10px 20px;
    border-radius: 12px;
    background: #000; /* inner black */
    position: relative;
    display: inline-block;
    text-decoration: none;
    z-index: 1;
  }

  .neon-border::before {
    content: "";
    position: absolute;
    top: -3px;
    left: -3px;
    right: -3px;
    bottom: -3px;
    border-radius: 14px;
    background: #000;
    border: 2px solid #001eff; /* outer neon blue */
    box-shadow: 0 0 10px #001eff, 0 0 20px #001eff;
    z-index: -2;
  }

  .neon-border::after {
    content: "";
    position: absolute;
    top: -6px;
    left: -6px;
    right: -6px;
    bottom: -6px;
    border-radius: 16px;
    border: 1px solid rgba(0, 30, 255, 0.6); /* faint outer glow */
    box-shadow: 0 0 20px rgba(0, 30, 255, 0.6);
    z-index: -3;
  }

  .neon-border:hover {
    color: #61a0ff;
    text-shadow: 0 0 5px #61a0ff, 0 0 10px #61a0ff;
  }
`}</style>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
