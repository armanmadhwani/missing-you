import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot')
const cursorOutline = document.querySelector('.cursor-outline')

window.addEventListener('mousemove', (e) => {
  const posX = e.clientX
  const posY = e.clientY

  // Dot follows immediately
  cursorDot.style.left = `${posX}px`
  cursorDot.style.top = `${posY}px`

  // Outline follows with delay (using GSAP for smoothness)
  gsap.to(cursorOutline, {
    x: posX,
    y: posY,
    duration: 0.15,
    ease: 'power2.out'
  })

  // Heart Trail Effect
  createHeartTrail(posX, posY)
})

function createHeartTrail(x, y) {
  const heart = document.createElement('div')
  heart.classList.add('heart-trail')
  document.body.appendChild(heart)

  heart.style.left = `${x}px`
  heart.style.top = `${y}px`

  // Randomize size and rotation
  const size = Math.random() * 10 + 5
  heart.style.width = `${size}px`
  heart.style.height = `${size}px`
  heart.style.transform = `rotate(${Math.random() * 360}deg)`

  // Animate and remove
  gsap.to(heart, {
    y: -50,
    x: (Math.random() - 0.5) * 30,
    opacity: 0,
    scale: 0,
    duration: 1,
    ease: 'power1.out',
    onComplete: () => {
      heart.remove()
    }
  })
}

// Hover effects for cursor
const interactiveElements = document.querySelectorAll('a, button, .emotion-card')

interactiveElements.forEach(el => {
  el.addEventListener('mouseenter', () => {
    gsap.to(cursorOutline, {
      scale: 1.5,
      backgroundColor: 'rgba(196, 155, 161, 0.1)',
      duration: 0.3
    })
  })

  el.addEventListener('mouseleave', () => {
    gsap.to(cursorOutline, {
      scale: 1,
      backgroundColor: 'transparent',
      duration: 0.3
    })
  })
})

// Loading Screen
window.addEventListener('load', () => {
  const loader = document.querySelector('.loader')
  const main = document.querySelector('main')

  // Simulate a minimum load time for effect
  setTimeout(() => {
    loader.style.opacity = '0'
    setTimeout(() => {
      loader.style.display = 'none'
      main.classList.remove('hidden')

      // Trigger Hero Animations
      initHeroAnimations()
    }, 800)
  }, 2000)
})

function initHeroAnimations() {
  const tl = gsap.timeline()

  tl.to('.hero-content', {
    opacity: 1,
    y: 0,
    duration: 1.5,
    ease: 'power3.out'
  })

  tl.from('.title', {
    scale: 0.9,
    opacity: 0,
    duration: 1,
    ease: 'back.out(1.7)'
  }, '-=1')

  tl.from('.subtitle', {
    y: 20,
    opacity: 0,
    duration: 1,
    ease: 'power2.out'
  }, '-=0.5')
}

// Scroll Animations
// Emotional Cards
gsap.utils.toArray('.emotion-card').forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    delay: i * 0.1,
    ease: 'power2.out'
  })
})



// Heart Sync Animation (Scroll Triggered)
gsap.from('.heart-sync', {
  scrollTrigger: {
    trigger: '.connection-section',
    start: 'top 70%',
  },
  scale: 0,
  opacity: 0,
  duration: 1,
  ease: 'elastic.out(1, 0.5)'
})



// Floating Elements (Simple Particle Effect)
const heroSection = document.querySelector('.hero-section')
for (let i = 0; i < 15; i++) {
  const particle = document.createElement('div')
  particle.classList.add('particle')

  // Random properties
  const size = Math.random() * 20 + 5
  particle.style.width = `${size}px`
  particle.style.height = `${size}px`
  particle.style.background = 'rgba(255, 255, 255, 0.5)'
  particle.style.position = 'absolute'
  particle.style.borderRadius = '50%'
  particle.style.left = `${Math.random() * 100}%`
  particle.style.top = `${Math.random() * 100}%`

  heroSection.appendChild(particle)

  // Animate
  gsap.to(particle, {
    y: -100 - Math.random() * 100,
    x: Math.random() * 50 - 25,
    opacity: 0,
    duration: Math.random() * 3 + 2,
    repeat: -1,
    ease: 'none',
    delay: Math.random() * 2
  })
}
