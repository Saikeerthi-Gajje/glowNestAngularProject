import { Injectable } from '@angular/core';
import { product } from './product-model';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Products {
  productList: product[] = [
    {
      productId: 1,
      productName: "Radiant Glow Serum",
      productDescription: "Radiant Glow Serum - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://naturali.co.in/cdn/shop/files/RADIANT_GLOW_FACE_SERUM-1_copy.webp?v=1737394250&width=1946",
      productPrice: 699,
      productCategory: "Skincare"
    },
    {
      productId: 2,
      productName: "Matte Lipstick",
      productDescription: " Matte Lipstick - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://swissbeauty.in/cdn/shop/products/SB-202M-301C_2c8b995b-4ec0-4fdb-9c1a-085f0320a4f6.jpg?v=1748634356",
      productPrice: 399,
      productCategory: "Makeup"
    },
    {
      productId: 3,
      productName: "Foxtale Sunscreen Lotion",
      productDescription: "SPF 50 PA++++: Offers high protection against both UVA and UVB rays for effective tan prevention and sunburn guard ",
      productImage: "https://foxtale.in/cdn/shop/files/FXN-ESDS50_1.jpg?v=1748864892",
      productPrice: 1499,
      productCategory: "Skincare"
    },
    {
      productId: 4,
      productName: "Pure Touch Compact",
      productDescription: "Pure Touch Compact - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://rukminim2.flixcart.com/image/704/844/xif0q/compact/k/q/s/10-proedit-silk-touch-perfecting-powder-sp04-lotus-make-up-original-imah9guf7zfys3rb.jpeg?q=90&crop=false",
      productPrice: 599,
      productCategory: "Makeup"
    },
    {
      productId: 5,
      productName: "Silken Touch Foundation",
      productDescription: "Silken Touch Foundation - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://m.media-amazon.com/images/I/51xMntX1nNL._UF350,350_QL80_.jpg",
      productPrice: 699,
      productCategory: "Makeup"
    },
    {
      productId: 6,
      productName: "GlowNest Kajal Stick",
      productDescription: "GlowNest Kajal Stick - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://naturespureblizz.com/wp-content/uploads/2024/08/1000219917-768x1065.jpg",
      productPrice: 799,
      productCategory: "Eye Makeup"
    },
    {
      productId: 7,
      productName: "Luminous Highlighter Palette",
      productDescription: "Luminous Highlighter Palette - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://ibacosmetics.com/cdn/shop/products/IbaMustHaveGlamMakeoverFacePalette_1.jpg?v=1679636087&width=800",
      productPrice: 899,
      productCategory: "Makeup"
    },
    {
      productId: 8,
      productName: "Water proof make up set",
      productDescription: "Consists of: 1. Iba Must Have Waterproof Foundation",
      productImage: "https://t3.ftcdn.net/jpg/10/87/58/78/240_F_1087587830_4cNhrIuDNqUeloNi4Gbphbrxb51sOWNm.jpg",
      productPrice: 2999,
      productCategory: "Skincare"
    },
    {
      productId: 9,
      productName: "Nude Eyeshadow Palette",
      productDescription: "Nude Eyeshadow Palette - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://sdcdn.io/mc/mac_sku_ST2N01_3000x3000_0.png?height=700px&width=700px",
      productPrice: 1099,
      productCategory: "Eye Makeup"
    },
    {
      productId: 10,
      productName: "GlowNest Lip Gloss",
      productDescription: "GlowNest Lip Gloss - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://marscosmetics.in/cdn/shop/files/3.2.jpg?v=1750833422",
      productPrice: 1199,
      productCategory: "Makeup"
    },
    {
      productId: 11,
      productName: "Peach Bloom Blush",
      productDescription: "Peach Bloom Blush - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://assets.myntassets.com/w_412,q_60,dpr_2,fl_progressive/assets/images/2024/OCTOBER/3/hdkCHNXA_b77ed842c4d345b789924a98bd70a940.jpg",
      productPrice: 1299,
      productCategory: "Makeup"
    },
    {
      productId: 12,
      productName: "Creamy Concealer Stick",
      productDescription: "Creamy Concealer Stick - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://m.bobbibrown.in/media/export/cms/products/responsive/bb_sku_H6W615_1x1_0.png?width=440&height=440",
      productPrice: 1299,
      productCategory: "Makeup"
    },
    {
      productId: 13,
      productName: "Daily Dew Cleanser",
      productDescription: "Daily Dew Cleanser - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://beautyhouse.com/cdn/shop/files/02tnegb0e6.png?v=1723955027",
      productPrice: 399,
      productCategory: "Skincare"
    },
    {
      productId: 14,
      productName: "Overnight Repair Cream",
      productDescription: "Overnight Repair Cream - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://m.media-amazon.com/images/I/41upoaCTZ6L._UF1000,1000_QL80_.jpg",
      productPrice: 499,
      productCategory: "Skincare"
    },
    {
      productId: 15,
      productName: "Natural Brow Filler",
      productDescription: "Natural Brow Filler - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://images-static.nykaa.com/media/catalog/product/b/8/b813a7dMAKAE00000445_1.jpg?tr=w-500",
      productPrice: 599,
      productCategory: "Eye Makeup"
    },
    {
      productId: 16,
      productName: "Rose Mist Toner",
      productDescription: "Rose Mist Toner - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://d2j6dbq0eux0bg.cloudfront.net/images/40724710/4329910571.jpg",
      productPrice: 699,
      productCategory: "Skincare"
    },
    {
      productId: 17,
      productName: "Satin Shine Nail Polish",
      productDescription: "Satin Shine Nail Polish - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://images.unsplash.com/photo-1602585578130-c9076e09330d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bmFpbCUyMHBvbGlzaHxlbnwwfHwwfHx8MA%3D%3D",
      productPrice: 799,
      productCategory: "Nails"
    },
    {
      productId: 18,
      productName: "Bright Eyes Cream",
      productDescription: "Bright Eyes Cream - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://images.unsplash.com/photo-1585652757146-e9d00bf2810c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHNlcnVtJTIwZmFjZXxlbnwwfHwwfHx8MA%3D%3D",
      productPrice: 899,
      productCategory: "Eye Care"
    },
    {
      productId: 19,
      productName: "Good Vibes Vitamin C serum",
      productDescription: "Vitamin C Serum - Premium product designed for daily use and lasting beauty.",
      productImage:"https://www.goodvibesonly.in/cdn/shop/files/GVVitaminC_gojiberryserum_540x.jpg?v=1682421482",
      productPrice: 999,
      productCategory: "Makeup"
    },
    {
      productId: 20,
      productName: "Coconut Lip Balm",
      productDescription: "Coconut Lip Balm - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/products/pictures/item/free/original/000000000494433101/Zw3w3x65Y-000000000494433101_1.jpg",
      productPrice: 1099,
      productCategory: "Lip Care"
    },
    {
      productId: 21,
      productName: "Vitamin C Face Wash",
      productDescription: "Vitamin C Face Wash - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://images.unsplash.com/photo-1653919198052-546d44e2458e?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZmFjZSUyMHdhc2h8ZW58MHx8MHx8fDA%3D",
      productPrice: 1199,
      productCategory: "Skincare"
    },
    {
      productId: 22,
      productName: "Berry Tinted Moisturizer",
      productDescription: "Berry Tinted Moisturizer - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://images.unsplash.com/photo-1732861612257-4207a7485257?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGNyZWFtJTIwc2tpbnxlbnwwfHwwfHx8MA%3D%3D",
      productPrice: 1299,
      productCategory: "Skincare"
    },
    {
      productId: 23,
      productName: "Herbal Face Pack",
      productDescription: "Herbal Face Pack - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://passionindulge.com/cdn/shop/products/Eternia_Mudd_pack-_2.jpg?v=1741344366&width=360",
      productPrice: 1299,
      productCategory: "Skincare"
    },
    {
      productId: 24,
      productName: "Skin Brightening Gel",
      productDescription: "Skin Brightening Gel - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://images.unsplash.com/photo-1708642448328-37631ca58d65?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2tpbiUyMGNhcmUlMjBjcmVhbXxlbnwwfHwwfHx8MA%3D%3D",
      productPrice: 399,
      productCategory: "Skincare"
    },
    {
      productId: 25,
      productName: "Daily Sun Shield SPF 50",
      productDescription: "Daily Sun Shield SPF 50 - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://images.unsplash.com/photo-1594527964562-32ed6eb11709?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHN1bnNjcmVlbnxlbnwwfHwwfHx8MA%3D%3D",
      productPrice: 1499,
      productCategory: "Sun Care"
    },
    {
      productId: 26,
      productName: "GlowNest Eye Shadow Duo",
      productDescription: "GlowNest Eye Shadow Duo - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://images.unsplash.com/photo-1625094640367-05f84293fe42?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZXllc2hhZG93JTIwcGFsZXR0ZXxlbnwwfHwwfHx8MA%3D%3D",
      productPrice: 599,
      productCategory: "Eye Makeup"
    },
    {
      productId: 27,
      productName: "Vasiline Touch Body Lotion",
      productDescription: "Vasiline Body Lotion - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://images.unsplash.com/photo-1606755612769-5655c261e8ce?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Ym9keSUyMGxvdGlvbnxlbnwwfHwwfHx8MA%3D%3D",
      productPrice: 699,
      productCategory: "Body Care"
    },
    {
      productId: 28,
      productName: "Refreshing Face Wipes",
      productDescription: "Refreshing Face Wipes - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://m.media-amazon.com/images/I/81GN1NUzG9L.jpg",
      productPrice: 799,
      productCategory: "Cleansing"
    },
    {
      productId: 29,
      productName: "Charcoal Face Scrub",
      productDescription: "Charcoal Face Scrub - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://niram.in/cdn/shop/products/charcoal-face-scrub_1-2.jpg?v=1616695527",
      productPrice: 7899,
      productCategory: "Exfoliation"
    },
    {
      productId: 30,
      productName: "Intense Repair Hair Serum",
      productDescription: "Intense Repair Hair Serum - Premium cosmetic product designed for daily use and lasting beauty.",
      productImage: "https://images.unsplash.com/photo-1610595433626-e45abdb5a88b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFpciUyMHNlcnVtfGVufDB8fDB8fHww",
      productPrice: 2999,
      productCategory: "Hair Care"
    },
    {
      productId: 31,
      productName: "Alps Goodness Rosemary Water",
      productDescription: "Alps Goodness Rosemary Water (100ml) | Rosemary water for hair | Hair Spray for Regrowth | Hair Growth Expert | Hair Growth Serum | Viral Rinse | Bestselling Spray",
      productImage: "https://m.media-amazon.com/images/I/51BJXTJ-KUL._UF1000,1000_QL80_.jpg",
      productPrice: 199,
      productCategory: "Hair Care"
    },
    {
      productId: 32,
      productName: "Good Vibes D-Tan Glow Night Cream",
      productDescription: "Good Vibes De-Tan Glow Night Cream Ubtan with Power of Serum | Tan free, Brightening, Pigmentation, Skin renewing, Sleep treatment (50 gm )",
      productImage: "https://www.goodvibesonly.in/cdn/shop/files/1_1_9ecd0f3a-4e0d-4fb6-a49b-eac3eff511ef_1080x.jpg?v=1712142145",
      productPrice: 199,
      productCategory: "Hair Care"
    },
    {
      productId: 33,
      productName: "L'Oreal Paris Ultimate Oil Nourish",
      productDescription: "L'Oreal Paris Ultimate Oil Nourish Trio (6 Oil Nourish Shampoo (180 ml) 6 Oil Nourish Conditioner (180ml)Extraordinary Oil Serum (30 ml))",
      productImage: "https://m.media-amazon.com/images/I/61GGg1vs3DL._UF1000,1000_QL80_.jpg",
      productPrice: 599,
      productCategory: "Hair Care"
    },

    {
      productId: 34,
      productName: "Nivea Body Lotion",
      productDescription: "Deep moisture serum with almond oil for dry skin.",
      productImage: "https://images.unsplash.com/photo-1632221522866-bf40bad1db53?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      productPrice: 275,
      productCategory: "Bodycare"
    },
    {
      productId: 35,
      productName: "Vaseline Cocoa Glow",
      productDescription: "Rich body lotion for radiant, even-toned skin.",
      productImage: "https://www.jiomart.com/images/product/original/491470866/vaseline-cocoa-glow-moisturising-cream-150-ml-product-images-o491470866-p491470866-3-202412241229.jpg?im=Resize=(420,420)",
      productPrice: 310,
      productCategory: "Bodycare"
    },
    {
      productId: 36,
      productName: "Dove Exfoliating Body Polish",
      productDescription: "Gentle exfoliation with a creamy formula.",
      productImage: "https://media6.ppl-media.com//tr:h-750,w-750,c-at_max,dpr-2/static/img/product/390622/dove-deeply-nourishing-body-wash-250-ml-15-56-11_5_display_1731323076_3d3b7727.jpg",
      productPrice: 499,
      productCategory: "Bodycare"
    },
    {
      productId: 37,
      productName: "Dove GLow Recharge Body Wash",
      productDescription: "48‑hour intense moisture for sensitive skin.",
      productImage: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQOPvq48rt_kIDqFXQsVzcnt5ukQln_wMY_YnT6XBUhQ15ipOAkm1mTk1sCXiWGV0yiMwznpLzprwFMdNO3mDFtBs8uzBA5fspBf-aFW67WYV11jASjcxOVLw",
      productPrice: 995,
      productCategory: "Bodycare"
    },
    {
      productId: 38,
      productName: "Turmeric Deep Cleansing Face Wash",
      productDescription: "Refreshing scent with essential oils.",
      productImage: "https://www.goodvibesonly.in/cdn/shop/products/good-vibes-reviving-face-wash-turmeric-120-ml_4_display_1554179302_19005cd1_540x.jpg?v=1623759357",
      productPrice: 199,
      productCategory: "Bodycare"
    },
    {
      productId: 39,
      productName: "MCaffeine Coffee Body Scrub",
      productDescription: "Tan removal scrub with pure coffee.",
      productImage: "https://www.fashionstorm.in/cdn/shop/products/ecbeb48e-81aa-4355-b9ff-2e693dc80d4c1659620716962-MCaffeine-Sustainable-Exfoliating-Coffee-Body-Scrub-for-Tan--12.jpg?v=1673805445",
      productPrice: 449,
      productCategory: "Bodycare"
    },
    {
      productId: 40,
      productName: "Nykaa Creme Nail Enamel - Wine & Chill",
      productDescription: "Coconut body oil for daily hydration.",
      productImage: "https://images-static.nykaa.com/media/catalog/product/a/4/a4bed56NYKAC00001793_2.jpg",
      productPrice: 120,
      productCategory: "Bodycare"
    },
    {
      productId: 41,
      productName: "Mac Curler",
      productDescription: "Curler with minimal heat.",
      productImage: "https://t4.ftcdn.net/jpg/13/31/96/77/240_F_1331967739_jz5GBpjyn25c1ATpZZ3tmslbiEM74D3S.jpg",
      productPrice: 180,
      productCategory: "Make up"
    },
    {
      productId: 42,
      productName: "Himalaya Herbal Body Lotion",
      productDescription: "Enriched with aloe vera and winter cherry.",
      productImage: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRA1X73kyvATL6vedkdjKbAJ7CK8-1aUA8kedLk4Uwj-ZeYchjUj5hcfl6AeurfKT1KO0Rjdk-elRS08JYg-c9nwpk4D0-HMqh1FKDJ4WpZqKMpTfU1kQhCQA",
      productPrice: 160,
      productCategory: "Bodycare"
    },
    {
      productId: 43,
      productName: "Aveeno Daily Moisturizing Lotion",
      productDescription: "Clinically proven to improve skin health.",
      productImage: "https://cdn.tirabeauty.com/v2/billowing-snowflake-434234/tira-p/wrkr/products/pictures/item/free/original/1100426/GKF-324riU-62600061577_1.jpg?dpr=1",
      productPrice: 850,
      productCategory: "Bodycare"
    }

  ];


  getProducts() {
    return of(this.productList)
  }

  addProducts(proobj: product) {

    let ob = new product();
    let prokeys = Object.keys(proobj);
    let obkeys = Object.keys(ob)
    if (obkeys.every(k => prokeys.includes(k))) {
      this.productList.push(proobj);
      return "product added successfully";
    }
    else {
      return "something went wrong"
    }
  }
  deleteProduct(pid: any) {
    const index = this.productList.findIndex((e) => e.productId == pid);
    if (index != -1) {
      this.productList.splice(index, 1);
      return "deleted successfully"
    }
    else {
      return "something went wrong"
    }
  }

  updateProduct(obj: any) {
    const index = this.productList.findIndex((e) => e.productId == obj.productId);
    this.productList.splice(index, 1, obj);
    return "product updated"
  }

  getProductById(pid: any) {
    return this.productList.find(e => e.productId == pid);
  }
  searchProduct(str: any) {
    return of(this.productList.filter(i => i.productName.includes(str)));
  }
}
