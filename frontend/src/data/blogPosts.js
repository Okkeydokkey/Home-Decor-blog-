// src/data/blogPosts.js

import openKitchen from "../assets/openkit.png";
import closedKitchen from "../assets/closekit.png";
import kitchenShelf from "../assets/shelf.png";
import livingRoom from "../assets/christmasparty.png";
import dining from "../assets/holidaytable.png";
import furniture from "../assets/halloweendoor.png";
import balcony from "../assets/outdoorparty.png";
import fall from "../assets/falltable.png";
import goldenHour from "../assets/golden hour.png";
import lawn from "../assets/enggarden.png";
import staircase from "../assets/staircase.png";
import bedroom from "../assets/bed1.png";
import side from "../assets/bedside.png";
import small from "../assets/smallbal.png";
import big from "../assets/bigbal.png";
import christable from "../assets/christable.png";
import birth from "../assets/birthday.png";
const blogPosts = [
  {
    slug: "design-your-open-kitchen",
    title: "Design Your Open Kitchen",
    tag: "Kitchen",
    space: "kitchen",
    img: openKitchen,
    content: [
      "An open kitchen is only as good as its flow. Before you touch a single finish, map out how people actually move between the stove, the sink, and the living space — that triangle decides whether the room feels effortless or crowded.",
      "Keep sightlines clean. Since the kitchen is now part of the living area, choose cabinetry and countertops that can hold their own next to your sofa and rug, not just next to your fridge.",
      "Zone it with materials, not walls. A change in flooring, a lowered pendant light, or a different cabinet tone can quietly mark 'this is the kitchen' without closing anything off.",
      "Finally, plan for noise and smell — a good extractor hood and a slightly separated prep zone go a long way toward keeping an open layout livable long after the design photos are taken.",
    ],
  },
  {
    slug: "closed-kitchen-designs",
    title: "Closed Kitchen Designs",
    tag: "Kitchen",
    space: "kitchen",
    img: closedKitchen,
    content: [
      "A closed kitchen isn't old-fashioned — it's a deliberate choice for households who cook often and want a dedicated, contained space to do it in.",
      "The biggest advantage is control: mess, steam, and strong smells stay in one room, and you're free to design purely around function instead of how it looks from the sofa.",
      "Use the walls to your advantage. Full-height cabinetry, a proper pantry wall, and a layout built around your actual cooking habits are easier to achieve when you're not compromising for an open view.",
      "A well-lit closed kitchen with a window or skylight avoids the one real downside — feeling cut off — while still keeping every bit of the privacy and storage.",
    ],
  },
  {
    slug: "kitchen-shelf-decor",
    title: "Kitchen Shelf Decor",
    tag: "Kitchen",
    space: "kitchen",
    img: kitchenShelf,
    content: [
      "Open shelving looks effortless in photos and takes real editing in practice. Start by pulling everything off your shelves and only putting back what you use often or genuinely love the look of.",
      "Group by height and color rather than by category — a row of similar-toned bowls reads calmer than a mix of everything you own.",
      "Leave breathing room. A shelf that's two-thirds full, with a plant or a stack of linen napkins tucked in, looks styled; a completely packed shelf looks like storage.",
      "Rotate a few pieces seasonally — a jug of dried wheat in fall, greenery in spring — so the shelves stay part of the room, not just a fixed display.",
    ],
  },
  {
    slug: "christmas-party-decor",
    title: "Christmas Party Decor",
    tag: "Holiday",
    space: "living-room",
    img: livingRoom,
    content: [
      "The best Christmas decor starts at the door. A simple wreath, warm porch light, and a runner of greenery set the tone before guests even step inside.",
      "Layer your lighting instead of relying on one bright source — string lights along a mantel, candles on side tables, and a dimmed overhead light make a room feel instantly festive.",
      "Stick to two or three colors so the space feels curated rather than cluttered — classic red and gold, or a quieter green and cream, both work beautifully.",
      "Don't forget scent. A simmering pot of cinnamon and orange peel, or a single well-placed candle, does as much for the mood as any garland.",
    ],
  },
  {
    slug: "christmas-party-table-decor",
    title: "Christmas Party Table Decor",
    tag: "Holiday",
    space: "dining-room",
    img: christable,
    content: [
      "A Christmas table doesn't need to be elaborate to feel special — a good linen runner, real candles, and a low centerpiece that doesn't block conversation are the real foundation.",
      "Mix textures over matching everything perfectly: a woven placemat, a glass, a sprig of pine, and simple white plates create more warmth than a fully matched set.",
      "Keep the centerpiece low and long rather than tall and wide, so guests can actually see and talk to each other across the table.",
      "Finish with small personal touches — a name card, a sprig tied with twine — that make the table feel set for your guests specifically, not just decorated.",
    ],
  },
  {
    slug: "holiday-table-decor",
    title: "Holiday Table Decor",
    tag: "Holiday",
    space: "dining-room",
    img: dining,
    content: [
      "A good holiday table setup should work for more than one celebration — think of it as a base you can adjust for Thanksgiving, Christmas, or New Year's with small swaps.",
      "Start with a neutral linen base, then build in seasonal color through napkins, a floral or foliage runner, and your choice of candle tone.",
      "Layer your place settings — a charger, a plate, a folded napkin, then your cutlery — for a table that looks intentional the moment guests sit down.",
      "Keep a small box of extras on hand — pinecones, sprigs of rosemary, a few taper candles — so you can restyle the same table for whichever holiday comes next.",
    ],
  },
  {
    slug: "halloween-door-decor",
    title: "Halloween Door Decor",
    tag: "Holiday",
    space: null,
    img: furniture,
    content: [
      "Your front door sets the tone for the whole house on Halloween — it's the one decoration every trick-or-treater actually stops in front of.",
      "A cluster of varying pumpkin sizes, some natural and some painted, reads more stylish than a single carved jack-o'-lantern alone.",
      "Add texture with dried corn stalks, dark ribbon, or a moody wreath in deep burgundy and black instead of the usual orange-and-black cliché.",
      "Keep the walkway lit with lanterns or path lights — it's practical for visitors and doubles as part of the display after dark.",
    ],
  },
  {
    slug: "birthday-table-decor",
    title: "Birthday Table Decor",
    tag: "Party",
    space: "dining-room",
    img: birth,
    content: [
      "A birthday table comes together fastest when you pick one anchor — a balloon garland, a cake stand, or a bold runner — and build everything else around it.",
      "Repeat two or three colors across the balloons, napkins, and any signage so the table feels styled even with mismatched plates or borrowed chairs.",
      "Give the cake its own moment. A slightly raised stand or a small dedicated section of the table draws the eye and works well for photos.",
      "Leave room for the food. It's easy to over-decorate a party table until there's nowhere left to actually put the plates — style around the function, not instead of it.",
    ],
  },
  {
    slug: "outdoor-party-decor",
    title: "Outdoor Party Decor",
    tag: "Party",
    space: "lawn",
    img: balcony,
    content: [
      "Outdoor decor has to work harder than indoor decor — wind, light, and changing temperatures all affect what actually holds up through the evening.",
      "String lights strung between two fixed points (a tree, a fence, a pole) instantly make a backyard feel like a proper venue rather than just a lawn with tables on it.",
      "Group seating in smaller clusters rather than one long row — it encourages conversation and makes an outdoor space feel intentional instead of scattered.",
      "Plan for the drop in temperature after sunset with a few blankets on hand and a fire pit or heater as both function and focal point.",
    ],
  },
  {
    slug: "fall-season-table-decor",
    title: "Fall Season Table Decor",
    tag: "Seasonal",
    space: "dining-room",
    img: fall,
    content: [
      "Fall tablescapes lean on texture more than color — dried grasses, mini pumpkins, and natural linen do most of the work before you add a single flower.",
      "Warm, muted tones (rust, mustard, deep green) photograph and feel far richer under candlelight than bright autumn orange on its own.",
      "Mix in something unexpected — a few branches, dried wheat, or seed pods — alongside the usual pumpkins so the table doesn't read as generic.",
      "Candlelight does the heavy lifting here. A cluster of taper or pillar candles at varying heights turns a simple fall table into something that feels like an occasion.",
    ],
  },
  {
    slug: "english-garden-decor",
    title: "English Garden Decor",
    tag: "Outdoor",
    space: "lawn",
    img: lawn,
    content: [
      "The charm of an English garden comes from controlled abundance — plants that look like they grew in naturally, even though every layer was carefully placed.",
      "Layer your planting by height: taller perennials and climbing roses at the back, mid-height shrubs and lavender in the middle, and low, spilling blooms at the border's edge.",
      "A winding path, even a short one, does more for the romantic feel than a straight line ever will — let the garden reveal itself a little at a time.",
      "Add a weathered bench, an arbor, or an aged trellis. A touch of imperfection is what separates an English garden from a manicured, formal one.",
    ],
  },
  {
    slug: "staircase-design",
    title: "Staircase Design",
    tag: "Home",
    space: null,
    img: staircase,
    content: [
      "A staircase is one of the few places in a home where function and design meet at every single step — worth treating as a feature, not an afterthought.",
      "Railings and balusters set the whole tone: slim iron spindles feel modern, turned wood feels traditional, and a solid glass panel feels quietly contemporary.",
      "A runner down the center adds warmth, softens noise, and protects the treads — choose a pattern that can handle daily wear without showing it too quickly.",
      "Use the wall alongside the stairs. A gallery of framed pieces or a bold paint color turns a plain stairwell into one of the most visited spots in the house.",
    ],
  },
  {
    slug: "bedroom-decor",
    title: "Bedroom Decor",
    tag: "Home",
    space: "bedroom",
    img: bedroom,
    content: [
      "A bedroom should feel finished before it feels styled — layered bedding, a proper headboard, and lighting you can control from the bed are the real foundation.",
      "Bring in at least two light sources beyond the overhead fixture — a bedside lamp and one accent light make the room feel considerably calmer in the evening.",
      "Texture does more here than color. A mix of linen, a wool throw, and a textured rug will make a neutral palette feel rich rather than plain.",
      "Keep surfaces edited. A nightstand with one lamp, one book, and one small object reads as intentional; a nightstand with everything you own reads as unfinished.",
    ],
  },
  {
    slug: "small-balcony-decor",
    title: "Small Balcony Decor",
    tag: "Outdoor",
    space: "balcony",
    img: small,
    content: [
      "A small balcony works best when you stop trying to fit full furniture and start thinking in layers — a slim bench, a stool, and a couple of hanging plants can do more than a bulky table and chairs ever will.",
      "Go vertical. Wall-mounted planters, a hanging light, and a tall narrow shelf free up floor space while still filling the balcony with life.",
      "Stick to a tight color palette — two tones plus greenery — so a small space reads as styled rather than crowded.",
      "A single well-placed rug and one good cushion instantly make even a tiny balcony feel like a proper sit-down spot, not just a leftover corner.",
    ],
  },
  {
    slug: "large-balcony-decor",
    title: "Large Balcony Decor",
    tag: "Outdoor",
    space: "balcony",
    img: big,
    content: [
      "A large balcony has room to be zoned — a small seating area for morning coffee, and a separate spot for evening lounging or dining, rather than one big open stretch.",
      "Don't let the extra space go bare. Larger planters, a proper outdoor rug, and a mix of seating heights fill a big balcony without making it feel like a showroom.",
      "Lean into real furniture here — a two-seater sofa or a small dining set can work on a large balcony in a way it never could on a smaller one.",
      "Lighting makes the biggest difference at night — string lights along the railing plus one or two lanterns at seating level turn a large balcony into an actual evening hangout.",
    ],
  },
  {
    slug: "bedside-decor",
    title: "Bedside Decor",
    tag: "Home",
    space: "bedroom",
    img: side,
    content: [
      "Your nightstand sets the mood for the whole room — keep it to a lamp, one book, and a small tray so it feels curated instead of cluttered.",
      "Choose a lamp with warm, dimmable light. Harsh overhead lighting has no place next to the bed, especially in the last hour before sleep.",
      "A small dish or tray for rings, glasses, or a phone keeps the surface tidy without losing function — everything has a spot, so nothing just piles up.",
      "Add one personal touch — a small framed photo, a candle, or a single stem in a bud vase — to make the bedside feel like yours, not a hotel room.",
    ],
  },
];

export default blogPosts;
