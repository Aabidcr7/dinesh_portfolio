'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Navigation from '@/components/navigation';
import {
  Download,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Calendar,
  Award,
  Code,
  Cloud,
  GitBranch,
  Shield,
  Database,
  Cpu,
  Globe,
  Server,
  Lock,
  Terminal,
  Layers,
  Container,
  Wrench,
  BarChart3,
  Github,
  Linkedin,
  ArrowRight,
  CheckCircle,
  Zap,
  Rocket,
  Target,
  Users,
  TrendingUp
} from 'lucide-react';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -200]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const techStack = [
    { name: 'Python', icon: Code, color: 'text-blue-400' },
    { name: 'Flask', icon: Server, color: 'text-green-400' },
    { name: 'React', icon: Layers, color: 'text-cyan-400' },
    { name: 'Docker', icon: Container, color: 'text-blue-500' },
    { name: 'Kubernetes', icon: Globe, color: 'text-blue-600' },
    { name: 'AWS', icon: Cloud, color: 'text-orange-400' },
    { name: 'Azure', icon: Cloud, color: 'text-blue-500' },
    { name: 'Terraform', icon: Wrench, color: 'text-purple-400' },
    { name: 'Jenkins', icon: GitBranch, color: 'text-red-400' },
    { name: 'Git', icon: Github, color: 'text-gray-400' },
  ];

  const skills = [
    { category: 'Programming', items: ['Python', 'JavaScript', 'SQL'], icon: Code },
    { category: 'Backend', items: ['Flask', 'Django'], icon: Server },
    { category: 'Frontend', items: ['React', 'HTML5', 'CSS3', 'JS (ES6)'], icon: Layers },
    { category: 'Databases', items: ['SQL Server', 'MySQL'], icon: Database },
    { category: 'DevOps', items: ['Jenkins', 'Azure DevOps', 'GitHub Actions'], icon: GitBranch },
    { category: 'Cloud', items: ['Azure', 'AWS (EC2, EKS, S3, IAM)'], icon: Cloud },
    { category: 'Containers', items: ['Docker', 'Kubernetes', 'ACR', 'EKS'], icon: Container },
    { category: 'IaC', items: ['Terraform', 'Ansible'], icon: Wrench },
    { category: 'Monitoring', items: ['Prometheus', 'Grafana'], icon: BarChart3 },
    { category: 'Security', items: ['SonarQube', 'Nexus3', 'OWASP'], icon: Shield },
  ];

  const experiences = [
    {
      title: 'Founder & Chief Technology Officer (CTO)',
      company: 'Uprootinnovation',
      period: 'November 2025 – Present',
      location: 'Chennai, India',
      achievements: [
        'Founded and leading technology-driven innovation company',
        'Leading technology strategy and innovation initiatives',
        'Overseeing full-stack development and DevOps operations',
        'Driving digital transformation and cloud architecture decisions',
        'Managing technical team and fostering engineering culture',
        'Implementing cutting-edge technologies and best practices',
        'Spearheading product development and technical roadmaps',
        'Ensuring scalability, security, and performance of all systems',
        'Building strategic partnerships and technical collaborations',
        'Transforming innovative ideas into scalable technical solutions'
      ],
      projects: ['Innovation Platform Development', 'Cloud Infrastructure Modernization', 'AI/ML Integration Projects', 'Enterprise Solutions Architecture', 'Startup MVP Development']
    },
    {
      title: 'Python Full Stack Developer | DevOps & Cloud Engineer',
      company: 'Finequs',
      period: 'May 2024 – July 2025',
      location: 'Chennai, India',
      achievements: [
        'Built Flask APIs, React UIs, SQL databases',
        'Managed CI/CD in Jenkins & Azure DevOps',
        'Used SonarQube & Nexus for quality + artifact management',
        'Deployed apps on Azure App Service, AKS, AWS EKS',
        'Automated infra using Terraform & Ansible',
        'Implemented authentication, REST APIs, integrations',
        'Optimized cloud workloads for performance & cost',
        'Automated 90% infra tasks',
        'Integrated OWASP DC for security',
        'Optimized deployments across Azure & AWS'
      ],
      projects: ['CGTMSE & TNCGSE – Banking', 'Finequs – Loan Aggregator', 'PDMS – Post-Disbursement System', 'Seragen – Healthcare (HLA Analysis)']
    },
    {
      title: 'Junior Cloud Engineer',
      company: 'Tech Mahindra',
      period: 'Dec 2021 – May 2024',
      location: 'Chennai, India',
      achievements: [
        'Maintained cloud infra & CI/CD pipelines',
        'Used Terraform, Ansible, Jenkins, Azure DevOps',
        'Assisted with Docker containerization',
        'Supported customers on Azure/AWS',
        'Setup basic firewall, ACL, Microsoft 365 admin',
        'Transitioned from support to CI/CD automation',
        'Improved cloud resource management'
      ],
      projects: ['British Telecom (BT) – Telecom Infrastructure']
    }
  ];

  const projects = [
    {
      title: 'CGTMSE & TNCGSE',
      category: 'Banking',
      description: 'Comprehensive banking solutions for government-sponsored loan schemes',
      role: 'Full Stack Developer | DevOps Engineer',
      tools: ['Flask', 'React', 'SQL Server', 'Azure', 'Jenkins', 'Docker'],
      achievements: [
        'Developed secure REST APIs for loan processing',
        'Implemented real-time dashboard for loan monitoring',
        'Automated deployment pipeline reducing deployment time by 60%',
        'Integrated with multiple banking APIs'
      ]
    },
    {
      title: 'Finequs Loan Aggregator',
      category: 'FinTech',
      description: 'Platform for aggregating and comparing loan products from multiple lenders',
      role: 'Full Stack Developer | DevOps Engineer',
      tools: ['Flask', 'React', 'MySQL', 'AWS', 'Terraform', 'Kubernetes'],
      achievements: [
        'Built scalable microservices architecture',
        'Implemented real-time loan eligibility calculator',
        'Reduced infrastructure costs by 40% through optimization',
        'Achieved 99.9% uptime with automated monitoring'
      ]
    },
    {
      title: 'PDMS (Post-Disbursement System)',
      category: 'Banking',
      description: 'Post-loan disbursement monitoring and management system',
      role: 'Full Stack Developer | DevOps Engineer',
      tools: ['Flask', 'React', 'SQL Server', 'Azure DevOps', 'SonarQube'],
      achievements: [
        'Implemented automated compliance checks',
        'Built real-time reporting dashboard',
        'Reduced manual processing by 85%',
        'Integrated with multiple payment gateways'
      ]
    },
    {
      title: 'Seragen Healthcare System',
      category: 'Healthcare',
      description: 'HLA (Human Leukocyte Antigen) analysis system for healthcare applications',
      role: 'Full Stack Developer | DevOps Engineer',
      tools: ['Flask', 'React', 'MySQL', 'AWS', 'Docker', 'Jenkins'],
      achievements: [
        'Developed secure patient data management system',
        'Implemented complex HLA matching algorithms',
        'Built automated testing pipeline with 95% coverage',
        'Complied with healthcare data security standards'
      ]
    },
    {
      title: 'British Telecom Cloud Infrastructure',
      category: 'Telecom',
      description: 'Cloud infrastructure modernization and automation for BT',
      role: 'Junior Cloud Engineer',
      tools: ['Azure', 'AWS', 'Terraform', 'Ansible', 'Jenkins'],
      achievements: [
        'Automated infrastructure provisioning',
        'Implemented CI/CD pipelines for telecom applications',
        'Reduced deployment time by 70%',
        'Improved system reliability and monitoring'
      ]
    }
  ];

  const certifications = [
    {
      name: 'AWS Certified Solutions Architect – Associate',
      issuer: 'Amazon Web Services',
      date: '2024',
      icon: Cloud
    }
  ];

  const floatingPositions = [
    { left: "36%", top: "15%" },
    { left: "34%", top: "23%" },
    { left: "85%", top: "32%" },
    { left: "70%", top: "86%" },
    { left: "84%", top: "25%" },
    { left: "34%", top: "26%" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground scroll-smooth">
      <Navigation />
      
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Advanced Background */}
        <div className="absolute inset-0">
          <div className="particle-bg" />
          <motion.div
            style={{ y: backgroundY }}
            className="absolute inset-0 advanced-gradient opacity-20"
          />
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background"
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {floatingPositions.map((pos, i) => (
            <motion.div
              key={i}
              className="absolute w-32 h-32 rounded-full holographic"
              style={{
                left: pos.left,
                top: pos.top,
              }}
              animate={{
                y: [0, -100, 0],
                x: [0, 50, 0],
                rotate: [0, 180, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 10 + i * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5,
              }}
            />
          ))}
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="space-y-8"
            >
              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="inline-block"
              >
                <div className="relative group">
                  <Badge variant="outline" className="text-lg px-6 py-3 glass-effect-dark border-primary/30 text-primary hover:border-primary transition-all duration-300">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      className="inline-block mr-3"
                    >
                      <Zap className="w-5 h-5" />
                    </motion.div>
                    Available for Opportunities
                  </Badge>
                  <motion.div
                    className="absolute inset-0 bg-primary/20 rounded-lg blur-lg"
                    animate={{ opacity: [0, 0.5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
              </motion.div>
              
              {/* Main Title */}
              <motion.h1 
                className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <span className="text-foreground">Hi, I'm </span>
                <motion.span 
                  className="text-gradient text-glow inline-block"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  Dinesh V
                </motion.span>
              </motion.h1>
              
              {/* Subtitle */}
              <motion.h2 
                className="text-2xl md:text-3xl lg:text-4xl text-muted-foreground leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <span className="text-gradient">Founder & CTO</span> | Python Full Stack Developer | DevOps & Cloud Engineer
              </motion.h2>
              
              {/* Description */}
              <motion.p 
                className="text-lg text-muted-foreground leading-relaxed max-w-2xl"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                4+ years of experience in building scalable applications, automating DevOps workflows, 
                and optimizing cloud infrastructure. Passionate about end-to-end development, 
                performance optimization, and cutting-edge technologies.
              </motion.p>
              
              {/* CTA Buttons */}
              <motion.div 
                className="flex flex-wrap gap-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group"
                >
                  <Button size="lg" className="magnetic-button advanced-gradient text-primary-foreground border-0 px-8 py-4 text-lg hover:tech-glow-intense">
                    <Download className="w-5 h-5 mr-3" />
                    View Resume
                  </Button>
                  <motion.div
                    className="absolute inset-0 rounded-lg tech-glow-intense"
                    animate={{ opacity: [0.3, 0.8, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group"
                >
                  <Button variant="outline" size="lg" className="glass-effect-dark border-primary/30 hover:border-primary px-8 py-4 text-lg group-hover:tech-glow transition-all duration-300">
                    <Mail className="w-5 h-5 mr-3" />
                    Contact Me
                  </Button>
                  <motion.div
                    className="absolute inset-0 rounded-lg bg-primary/10 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </motion.div>
              </motion.div>
              
              {/* Contact Info */}
              <motion.div 
                className="flex flex-wrap items-center gap-8 text-sm text-muted-foreground"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                {[
                  { icon: MapPin, text: "Chennai, India" },
                  { icon: Mail, text: "dinesh@uprootinnovation.com" },
                  { icon: Phone, text: "+91-8637656625" },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-3 group"
                    whileHover={{ scale: 1.05 }}
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <item.icon className="w-5 h-5 text-primary group-hover:text-primary transition-colors" />
                    </motion.div>
                    <span className="group-hover:text-foreground transition-colors">{item.text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
            
            {/* Tech Stack Card */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative perspective-1000"
            >
              <motion.div
                className="relative z-10 floating-card"
                whileHover={{
                  rotateY: 5,
                  rotateX: 5,
                  scale: 1.02,
                }}
                transition={{ duration: 0.4 }}
              >
                <Card className="glass-effect-dark tech-glow-intense border-primary/20 overflow-hidden">
                  <CardContent className="p-8">
                    <motion.h3 
                      className="text-3xl font-bold mb-8 text-center text-gradient"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.8 }}
                    >
                      Tech Stack
                    </motion.h3>
                    
                    <div className="grid grid-cols-3 md:grid-cols-5 gap-6">
                      {techStack.map((tech, index) => (
                        <motion.div
                          key={tech.name}
                          initial={{ opacity: 0, scale: 0, rotate: -180 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          transition={{ 
                            duration: 0.5, 
                            delay: 0.1 * index + 0.8,
                            type: "spring",
                            stiffness: 100
                          }}
                          whileHover={{ 
                            scale: 1.2,
                            rotate: 10,
                            z: 50,
                          }}
                          whileTap={{ scale: 0.9 }}
                          className="flex flex-col items-center gap-3 group"
                        >
                          <motion.div
                            className="w-16 h-16 rounded-2xl skill-orb flex items-center justify-center relative"
                            whileHover={{
                              boxShadow: "0 0 30px oklch(0.6 0.24 240 / 0.6)",
                            }}
                          >
                            <tech.icon className={`w-8 h-8 ${tech.color} relative z-10`} />
                            <motion.div
                              className="absolute inset-0 rounded-2xl bg-primary/20"
                              animate={{ opacity: [0, 0.5, 0] }}
                              transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                            />
                          </motion.div>
                          <motion.span 
                            className="text-xs text-center font-medium group-hover:text-primary transition-colors"
                            whileHover={{ scale: 1.1 }}
                          >
                            {tech.name}
                          </motion.span>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
              
              {/* Advanced Floating Elements */}
              <motion.div
                animate={{ 
                  y: [-30, 30, -30],
                  rotate: [0, 180, 360],
                  scale: [1, 1.3, 1],
                }}
                transition={{ 
                  duration: 8, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="absolute -top-16 -right-16 w-32 h-32 bg-gradient-to-br from-primary/30 to-blue-500/30 rounded-full blur-2xl"
              />
              <motion.div
                animate={{ 
                  y: [30, -30, 30],
                  rotate: [360, 180, 0],
                  scale: [1.2, 1, 1.2],
                }}
                transition={{ 
                  duration: 10, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 2
                }}
                className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-tr from-blue-500/30 to-purple-500/30 rounded-full blur-2xl"
              />
              <motion.div
                animate={{ 
                  x: [-20, 20, -20],
                  y: [-20, 20, -20],
                  scale: [1, 1.5, 1],
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
              whileHover={{ scale: 1.02 }}
            >
              About <span className="text-gradient text-glow">Me</span>
            </motion.h2>
            <motion.p 
              className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              A passionate developer bridging the gap between software development and DevOps automation,
              transforming innovative ideas into scalable technical solutions.
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-12 mb-20">
            {/* Experience Timeline */}
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <Card className="glass-effect-dark tech-glow-intense border-primary/20 overflow-hidden h-full">
                <CardContent className="p-10">
                  <motion.h3 
                    className="text-3xl font-bold mb-10 text-gradient flex items-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    >
                      <Rocket className="w-8 h-8" />
                    </motion.div>
                    Professional Journey
                  </motion.h3>
                  
                  <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-8 top-0 bottom-0 w-1 timeline-connector" />
                    
                    <div className="space-y-12">
                      {experiences.map((exp, index) => (
                        <motion.div
                          key={index}
                          className="relative"
                          initial={{ opacity: 0, x: -50 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.8, delay: index * 0.2 }}
                          viewport={{ once: true }}
                        >
                          {/* Timeline Dot */}
                          <motion.div
                            className="absolute -left-2 top-0 w-6 h-6 bg-primary rounded-full border-4 border-background z-10"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                          />
                          
                          <div className="ml-16 p-6 rounded-2xl glass-effect border border-primary/20 hover:border-primary/40 transition-all duration-300 group">
                            <div className="flex flex-wrap items-center gap-3 mb-4">
                              <h4 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                                {exp.title}
                              </h4>
                              <Badge variant="secondary" className="glass-effect-dark border-primary/30">
                                {exp.company}
                              </Badge>
                            </div>
                            
                            <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
                              <span className="flex items-center gap-2 group-hover:text-primary transition-colors">
                                <Calendar className="w-4 h-4" />
                                {exp.period}
                              </span>
                              <span className="flex items-center gap-2 group-hover:text-primary transition-colors">
                                <MapPin className="w-4 h-4" />
                                {exp.location}
                              </span>
                            </div>
                            
                            <div className="grid md:grid-cols-2 gap-6">
                              <div>
                                <h5 className="font-semibold text-primary mb-3">Key Achievements</h5>
                                <ul className="space-y-2">
                                  {exp.achievements.slice(0, 4).map((achievement, i) => (
                                    <motion.li
                                      key={i}
                                      className="flex items-start gap-3 text-sm text-muted-foreground group-hover:text-foreground transition-colors"
                                      initial={{ opacity: 0, x: -20 }}
                                      whileInView={{ opacity: 1, x: 0 }}
                                      transition={{ duration: 0.3, delay: i * 0.1 }}
                                      viewport={{ once: true }}
                                    >
                                      <motion.div
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                                      >
                                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                      </motion.div>
                                      <span>{achievement}</span>
                                    </motion.li>
                                  ))}
                                </ul>
                              </div>
                              
                              {index !== 0 && (
                                <div>
                                  <h5 className="font-semibold text-primary mb-3">Projects</h5>
                                  <div className="flex flex-wrap gap-2">
                                    {exp.projects.map((project, i) => (
                                      <motion.div
                                        key={i}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                      >
                                        <Badge 
                                          variant="outline" 
                                          className="text-xs glass-effect-dark border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300"
                                        >
                                          {project}
                                        </Badge>
                                      </motion.div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Side Cards */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Education Card */}
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="glass-effect-dark tech-glow border-primary/20 overflow-hidden">
                  <CardContent className="p-8">
                    <motion.h3 
                      className="text-2xl font-bold mb-6 text-gradient flex items-center gap-3"
                      whileHover={{ scale: 1.05 }}
                    >
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                      >
                        <Award className="w-6 h-6" />
                      </motion.div>
                      Education
                    </motion.h3>
                    <div className="space-y-6">
                      <motion.div
                        className="p-4 rounded-xl glass-effect border border-primary/20 hover:border-primary/40 transition-all duration-300"
                        whileHover={{ scale: 1.02 }}
                      >
                        <h4 className="font-semibold text-foreground mb-2">B.E. – Electronics and Communication Engineering</h4>
                        <p className="text-sm text-muted-foreground mb-1">Peri Institute of Technology, Anna University</p>
                        <p className="text-sm text-primary font-medium">2021</p>
                      </motion.div>
                      
                      <Separator className="bg-primary/20" />
                      
                      <motion.div
                        className="p-4 rounded-xl glass-effect border border-primary/20 hover:border-primary/40 transition-all duration-300"
                        whileHover={{ scale: 1.02 }}
                      >
                        <h4 className="font-semibold text-foreground mb-2">BSNL Internship</h4>
                        <p className="text-sm text-muted-foreground">"Efficient Bandwidth Management using Load Balancing & Link Bundling"</p>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Certifications Card */}
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="glass-effect-dark tech-glow border-primary/20 overflow-hidden">
                  <CardContent className="p-8">
                    <motion.h3 
                      className="text-2xl font-bold mb-6 text-gradient flex items-center gap-3"
                      whileHover={{ scale: 1.05 }}
                    >
                      <motion.div
                        animate={{ rotate: [0, -10, 10, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        <Award className="w-6 h-6" />
                      </motion.div>
                      Certifications
                    </motion.h3>
                    <div className="space-y-4">
                      {certifications.map((cert, index) => (
                        <motion.div
                          key={index}
                          className="flex items-start gap-4 p-4 rounded-xl glass-effect border border-primary/20 hover:border-primary/40 transition-all duration-300 group"
                          whileHover={{ scale: 1.02, x: 5 }}
                        >
                          <motion.div
                            className="w-12 h-12 rounded-xl skill-orb flex items-center justify-center flex-shrink-0"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                          >
                            <cert.icon className="w-6 h-6 text-primary" />
                          </motion.div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                              {cert.name}
                            </h4>
                            <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                              {cert.issuer} • {cert.date}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>

          {/* Skills Section */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <Card className="glass-effect-dark tech-glow-intense border-primary/20 overflow-hidden">
              <CardContent className="p-10">
                <motion.h3 
                  className="text-3xl font-bold mb-12 text-center text-gradient"
                  whileHover={{ scale: 1.02 }}
                >
                  Technical Skills & Expertise
                </motion.h3>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {skills.map((skill, index) => (
                    <motion.div
                      key={skill.category}
                      initial={{ opacity: 0, scale: 0.9, rotateY: -90 }}
                      whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                      transition={{ 
                        duration: 0.6, 
                        delay: index * 0.1,
                        type: "spring",
                        stiffness: 80
                      }}
                      viewport={{ once: true }}
                      whileHover={{ 
                        scale: 1.05,
                        rotateX: 5,
                        rotateY: 5,
                        z: 50,
                      }}
                      whileTap={{ scale: 0.98 }}
                      className="perspective-1000"
                    >
                      <div className="glass-effect-dark rounded-2xl p-6 border border-primary/20 hover:border-primary/40 transition-all duration-300 h-full group">
                        <div className="flex items-center gap-4 mb-6">
                          <motion.div
                            className="w-14 h-14 rounded-2xl skill-orb flex items-center justify-center"
                            whileHover={{ 
                              scale: 1.1,
                              rotate: 360,
                            }}
                            transition={{ duration: 0.6 }}
                          >
                            <skill.icon className="w-7 h-7 text-primary" />
                          </motion.div>
                          <h4 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                            {skill.category}
                          </h4>
                        </div>
                        
                        <div className="flex flex-wrap gap-2">
                          {skill.items.map((item, i) => (
                            <motion.div
                              key={i}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Badge 
                                variant="secondary" 
                                className="text-xs glass-effect border-primary/30 hover:bg-primary/20 hover:border-primary hover:text-primary transition-all duration-300"
                              >
                                {item}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Featured <span className="text-primary">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Showcasing my expertise in full-stack development and DevOps automation
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="glass-effect h-full hover:tech-glow transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant="secondary">{project.category}</Badge>
                      <div className="flex items-center gap-1 text-primary">
                        <Target className="w-4 h-4" />
                        <span className="text-sm">{project.role.split('|')[0].trim()}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                    <p className="text-muted-foreground mb-4 text-sm">{project.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold mb-2 text-primary">Key Achievements:</h4>
                      <ul className="space-y-1">
                        {project.achievements.slice(0, 3).map((achievement, i) => (
                          <li key={i} className="text-xs text-muted-foreground flex items-start gap-1">
                            <CheckCircle className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold mb-2 text-primary">Technologies:</h4>
                      <div className="flex flex-wrap gap-1">
                        {project.tools.map((tool, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {tool}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    {/* Removed View Details button as requested */}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Get In <span className="text-primary">Touch</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Let's discuss how I can contribute to your next project
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="glass-effect h-full">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 text-primary">Contact Information</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold">Email</h4>
                        <p className="text-muted-foreground">dinesh@uprootinnovation.com</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold">Phone</h4>
                        <p className="text-muted-foreground">+91-8637656625 / +91-9789925571</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold">Location</h4>
                        <p className="text-muted-foreground">Chennai, India</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                        <Linkedin className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold">LinkedIn</h4>
                        <a 
                          href="https://www.linkedin.com/in/dineshv12101999" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          linkedin.com/in/dineshv12101999
                        </a>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8 pt-6 border-t">
                    <h4 className="font-semibold mb-4">Connect with me</h4>
                    <div className="flex gap-4">
                      <motion.a
                        href="https://www.linkedin.com/in/dineshv12101999"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center hover:bg-primary/30 transition-colors"
                      >
                        <Linkedin className="w-5 h-5 text-primary" />
                      </motion.a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="glass-effect">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 text-primary">Send Message</h3>
                  
                  <form className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Your Name"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                        placeholder="Your message here..."
                      />
                    </div>
                    
                    <Button type="submit" className="w-full">
                      <Mail className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="text-muted-foreground">
                © 2024 Dinesh V. All rights reserved.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <motion.a
                href="https://www.linkedin.com/in/dineshv12101999"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
              </motion.a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}