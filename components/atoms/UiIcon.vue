<script setup lang="ts">
import {BedDouble,Plane,Car,BusFront,PlaneTakeoff,Landmark,CalendarDays,UserRound,ChevronDown,ChevronUp,ChevronLeft,ChevronRight,Heart,Menu,X,MapPin,Check,ShoppingBag,CircleHelp,SlidersHorizontal,ArrowRight,ArrowLeft,Search,ShieldCheck,Star,Trash2,Globe,Mail,Phone,Info,Plus,Minus,Eye,UsersRound,Building2,Ticket,LogOut,Maximize2,Share2} from 'lucide-vue-next'
const icons={BedDouble,Plane,Car,BusFront,PlaneTakeoff,Landmark,CalendarDays,UserRound,ChevronDown,ChevronUp,ChevronLeft,ChevronRight,Heart,Menu,X,MapPin,Check,ShoppingBag,CircleHelp,SlidersHorizontal,ArrowRight,ArrowLeft,Search,ShieldCheck,Star,Trash2,Globe,Mail,Phone,Info,Plus,Minus,Eye,UsersRound,Building2,Ticket,LogOut,Maximize2,Share2}
defineProps<{name:keyof typeof icons;size?:number}>()
</script>
<template>
<component :is="icons[name]" :size="size||21" :stroke-width="1.65" aria-hidden="true"/>
</template>
