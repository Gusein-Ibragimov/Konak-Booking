<script setup lang="ts">
defineProps<{ editable?: boolean }>()
const cart = useCartStore(),
  money = useMoney()
</script>
<template>
  <div class="stack">
    <CartLine
      v-for="i in cart.items"
      :key="i.key"
      :item="i"
      :total="money(lineTotal(i))"
      :editable="editable"
      @remove="cart.remove(i.key)"
      @rooms="i.trip.rooms = $event"
    /><EmptyBox v-if="!cart.items.length" title="Sepetiniz boş" />
  </div>
</template>
