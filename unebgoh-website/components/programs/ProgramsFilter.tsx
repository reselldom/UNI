"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type FilterOption = "tous" | "licence" | "diplome" | "certificat" | "maitrise";

interface ProgramsFilterProps {
  onFilterChange?: (filter: FilterOption) => void;
}

const ProgramsFilter = ({ onFilterChange }: ProgramsFilterProps) => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("tous");

  const filters: { value: FilterOption; label: string }[] = [
    { value: "tous", label: "Tous" },
    { value: "licence", label: "Licence" },
    { value: "diplome", label: "Diplôme" },
    { value: "certificat", label: "Certificat" },
    { value: "maitrise", label: "Maîtrise" },
  ];

  const handleFilterClick = (filter: FilterOption) => {
    setActiveFilter(filter);
    onFilterChange?.(filter);
  };

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-12">
      {filters.map((filter) => (
        <motion.button
          key={filter.value}
          onClick={() => handleFilterClick(filter.value)}
          className={`px-6 py-2.5 rounded-full font-cta font-medium transition-all ${
            activeFilter === filter.value
              ? "bg-primary text-white shadow-lg"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {filter.label}
        </motion.button>
      ))}
    </div>
  );
};

export default ProgramsFilter;
