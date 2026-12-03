import { Tip } from '../models'

const base = 'https://europeanpetfood.org/pet-food-facts/fact-sheets'

export const tips: Tip[] = [
  new Tip('home-made-diets', 'Home Made Diets',
    'Dogs need 37 nutrients and cats over 40, so a home-cooked menu is hard to balance.',
    `${base}/nutrition/home-made-diets/`, 'home'),
  new Tip('vegetarian-diets', 'Vegetarian diets',
    'Cats and dogs have very different needs. Find out whether a vegetarian diet is safe.',
    `${base}/nutrition/vegetarian-diets/`, 'leaf'),
  new Tip('dog-food-for-cat', 'Can I feed dog food to my cat?',
    'The nutritional requirements of dogs and cats differ. See why one food does not fit both.',
    `${base}/nutrition/can-i-feed-dog-food-to-my-cat/`, 'paw'),
  new Tip('water', 'The importance of water in your pet’s diet',
    'Why water is essential, how to spot dehydration and how much a pet should drink.',
    `${base}/nutrition/the-importance-of-water-in-your-pets-diet/`, 'droplet'),
  new Tip('chews-and-treats', 'Chews and treats for dogs',
    'How to give treats responsibly and keep the overall diet balanced and safe.',
    `${base}/quality-and-safety/chews-and-treats-for-dogs/`, 'heart'),
  new Tip('environment', 'The Environmental Impact of Keeping a Pet',
    'How to feed your pet in a way that respects the environment.',
    `${base}/environment-and-sustainability/the-environmental-impact-of-keeping-a-pet/`, 'globe'),
]
