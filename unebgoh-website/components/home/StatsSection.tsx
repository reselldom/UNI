"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Users, BookOpen, Award, Building } from "lucide-react";

interface StatProps {
  icon: React.ReactNode;
  value: number;
  suffix?: string;
  label: string;
  delay?: number;
}

const StatCard = ({ icon, value, suffix = "", label, delay = 0 }: StatProps) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center text-center p-6"
    >
      <div className="mb-4 p-4 bg-primary/10 rounded-full text-primary">
        {icon}
      </div>
      <div className="text-4xl md:text-5xl font-bold font-heading text-primary mb-2">
        {suffix === "+" ? "+" : ""}
        {count}
        {suffix !== "+" ? suffix : ""}
      </div>
      <div className="text-muted-foreground font-medium">{label}</div>
    </motion.div>
  );
};

const StatsSection = () => {
  const stats = [
    {
      icon: <Users className="h-8 w-8" />,
      value: 500,
      suffix: "+",
      label: "Diplômés",
    },
    {
      icon: <Building className="h-8 w-8" />,
      value: 3,
      suffix: "",
      label: "Facultés",
    },
    {
      icon: <BookOpen className="h-8 w-8" />,
      value: 15,
      suffix: "+",
      label: "Programmes",
    },
    {
      icon: <Award className="h-8 w-8" />,
      value: 5,
      suffix: "+",
      label: "Ans d'Excellence",
    },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              icon={stat.icon}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
