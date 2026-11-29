// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { Menu, X } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { useState } from "react";

// const links = [
//   { name: "Work", href: "/projects" },
//   { name: "About", href: "/about-me" },
//   { name: "Skills", href: "/skills" },
//   { name: "Blog", href: "/blog" },
//   { name: "Contact", href: "/#contact" },
// ];

// export default function Navbar() {
//   const pathname = usePathname();
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   return (
//     <nav className="fixed top-0 w-full bg-[color:var(--bg)]/80 backdrop-blur-md border-b border-[color:var(--border)] z-50">
//       <div className="container-page h-16 flex items-center justify-between">
//         <Link href="/" className="font-[var(--font-display)] text-lg font-semibold tracking-tight">
//           Henry Edet
//         </Link>

//         {/* Desktop Links */}
//         <div className="hidden md:flex items-center gap-8">
//           {links.map((link) => (
//             <Link
//               key={link.href}
//               href={link.href}
//               className={`text-sm transition-colors ${
//                 pathname === link.href
//                   ? "text-[color:var(--ink)]"
//                   : "text-[color:var(--ink-muted)] hover:text-[color:var(--ink)]"
//               }`}
//             >
//               {link.name}
//             </Link>
//           ))}
//         </div>

//         {/* Mobile toggle */}
//         <div className="flex md:hidden items-center gap-2">
//           <Button
//             variant="ghost"
//             size="icon"
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             aria-label="Toggle menu"
//           >
//             {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//           </Button>
//         </div>
//       </div>

//       {mobileMenuOpen && (
//         <div className="md:hidden px-4 pb-4 pt-2 border-t border-[color:var(--border)]">
//           <div className="flex flex-col gap-1">
//             {links.map((link) => (
//               <Link
//                 key={link.href}
//                 href={link.href}
//                 onClick={() => setMobileMenuOpen(false)}
//                 className={`block text-sm py-2 ${
//                   pathname === link.href
//                     ? "text-[color:var(--ink)]"
//                     : "text-[color:var(--ink-muted)]"
//                 }`}
//               >
//                 {link.name}
//               </Link>
//             ))}
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }
