"use client"
import { useState, useEffect } from "react"
import SearchBar from "@/components/SearchBar"
import CategorySection from "@/components/CategorySection"

interface PriceMap {
  [key: string]: number;
}

export default function Product() {
  const [prices, setPrices] = useState<PriceMap>({});
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function fetchPrices() {
      try {
        const res = await fetch('/api/prices');
        const data = await res.json();
        if (!data.error) {
          setPrices(data);
        }
      } catch (err) {
        console.error("Error fetching prices:", err);
      }
    }
    fetchPrices();
  }, []);

  const getPrice = (productName: string, defaultPrice: number = 0): number => {
    return prices[productName] !== undefined ? prices[productName] : defaultPrice;
  };

  const categoriesData = [
    {
      id: "yarn",
      title: "เส้นด้าย (Yarn)",
      items: [
        {
          name: "Cotton Yarn",
          price: 0,
          image: "/cotton_yarn.jpg",
          description: "ด้ายฝ้ายธรรมชาติ",
          products: [
            { name: "OE Yarn เบอร์ 7", price: getPrice("OE Yarn เบอร์ 7"), image: "/cotton_yarn.jpg" },
            { name: "OE Yarn เบอร์ 10", price: getPrice("OE Yarn เบอร์ 10"), image: "/cotton_yarn.jpg" },
            { name: "Ring Card Yarn เบอร์ 10", price: getPrice("Ring Card Yarn เบอร์ 10"), image: "/cotton_yarn.jpg" },
            { name: "Ring Card Yarn เบอร์ 20", price: getPrice("Ring Card Yarn เบอร์ 20"), image: "/cotton_yarn.jpg" },
            { name: "Ring Combed Yarn เบอร์ 30", price: getPrice("Ring Combed Yarn เบอร์ 30"), image: "/cotton_yarn.jpg" },
            { name: "Ring Combed Yarn เบอร์ 40", price: getPrice("Ring Combed Yarn เบอร์ 40"), image: "/cotton_yarn.jpg" }
          ]
        },
        {
          name: "Polyester Yarn",
          price: 0,
          image: "/polyester_yarn.jpg",
          description: "ด้ายโพลีเอสเตอร์",
          products: [
            { name: "NE เบอร์ 20/1", price: getPrice("NE เบอร์ 20/1"), image: "/polyester_yarn.jpg" },
            { name: "NE เบอร์ 30/1", price: getPrice("NE เบอร์ 30/1"), image: "/polyester_yarn.jpg" },
            { name: "NE เบอร์ 40/1", price: getPrice("NE เบอร์ 40/1"), image: "/polyester_yarn.jpg" }
          ]
        },
        {
          name: "Poly DIY Yarn",
          price: 0,
          image: "/poly_diy_yarn.jpg",
          description: "ด้ายโพลี DIY",
          products: [
            { name: "Poly DIY 50/72", price: getPrice("Poly DIY 50/72"), image: "/poly_diy_yarn.jpg" },
            { name: "Poly DIY 75/72", price: getPrice("Poly DIY 75/72"), image: "/poly_diy_yarn.jpg" },
            { name: "Poly DIY 150/144", price: getPrice("Poly DIY 150/144"), image: "/poly_diy_yarn.jpg" },
            { name: "DIY Doped Dyed 75/72", price: getPrice("DIY Doped Dyed 75/72"), image: "/poly_diy_yarn.jpg" },
            { name: "DIY Doped Dyed 150/48", price: getPrice("DIY Doped Dyed 150/48"), image: "/poly_diy_yarn.jpg" }
          ]
        },
        {
          name: "Recycled Yarn (RPET)",
          price: 0,
          image: "/RPET.jpg",
          description: "ด้ายรีไซเคิล ผลิตจากขวดน้ำ PET Bottle",
          products: [
            { name: "DIY 50/72", price: getPrice("DIY 50/72"), image: "/RPET.jpg" },
            { name: "DIY 75/72", price: getPrice("DIY 75/72"), image: "/RPET.jpg" },
            { name: "DIY 75/72/2", price: getPrice("DIY 75/72/2"), image: "/RPET.jpg" }
          ]
        },
        {
          name: "Functional Yarn",
          price: 0,
          image: "/functional_yarn.jpg",
          description: "ด้ายพิเศษ",
          products: [
            { name: "Functional Yarn", price: getPrice("Functional Yarn"), image: "/functional_yarn.jpg" }
          ]
        }
      ]
    },
    {
      id: "fabric",
      title: "ผ้าทอ / ผ้าถัก (Fabric)",
      items: [
        {
          name: "Woven Fabric",
          price: 0,
          image: "/woven_fabric.jpg",
          description: "ผ้าทอ",
          products: [
            { name: "Woven Fabric", price: getPrice("Woven Fabric"), image: "/woven_fabric.jpg" }
          ]
        },
        {
          name: "Knitted Fabric",
          price: 0,
          image: "/knitted_yarn.jpg",
          description: "ผ้าถัก",
          products: [
            { name: "ผ้าเรียบ Poky Single Jersy", price: getPrice("ผ้าเรียบ Poky Single Jersy"), image: "/knitted_yarn.jpg" },
            { name: "ผ้าจูติ PIQUE", price: getPrice("ผ้าจูติ PIQUE"), image: "/temp.png" },
            { name: "ผ้าอินเตอร์ล็อค Interlock", price: getPrice("ผ้าอินเตอร์ล็อค Interlock"), image: "/knitted_yarn.jpg" },
            { name: "ผ้า Drytech (Cotton Poly)", price: getPrice("ผ้า Drytech (Cotton Poly)"), image: "/knitted_yarn.jpg" }
          ]
        }
      ]
    },
    {
      id: "clothing",
      title: "เสื้อผ้าสำเร็จรูป (Clothing)",
      items: [
        {
          name: "T-shirt",
          price: 350,
          image: "/tshirt.jpg",
          description: "เสื้อคอกลม",
          products: [
            { name: "แบบ Cotton", price: getPrice("แบบ Cotton"), image: "/tshirt.jpg" },
            { name: "แบบ Poly", price: getPrice("แบบ Poly"), image: "/tshirt.jpg" }
          ]
        },
        {
          name: "Drytech",
          price: 890,
          image: "/drytech.jpg",
          description: "เสื้อโปโล",
          products: [
            { name: "Drytech เสื้อโปโล", price: getPrice("Drytech เสื้อโปโล"), image: "/drytech.jpg" }
          ]
        },
        {
          name: "Recycled Clothing",
          price: 890,
          image: "/recycled.jpg",
          description: "เสื้อโปโลและเสื้อคอกลม",
          products: [
            { name: "เสื้อโปโล", price: getPrice("เสื้อโปโล"), image: "/recycled.jpg" },
            { name: "เสื้อคอกลม", price: getPrice("เสื้อคอกลม"), image: "/recycled.jpg" }
          ]
        },
        {
          name: "Shirting Uniform",
          price: 890,
          image: "/shirting.jpg",
          description: "เสื้อเชิ้ต",
          products: [
            { name: "เสื้อเชิ้ต", price: getPrice("เสื้อเชิ้ต"), image: "/shirting.jpg" }
          ]
        },
        {
          name: "Custom Clothing",
          price: 890,
          image: "/jersey.jpg",
          description: "เสื้อพิมพ์ลาย",
          products: [
            { name: "เสื้อพิมพ์ลาย Custom", price: getPrice("เสื้อพิมพ์ลาย Custom"), image: "/jersey.jpg" }
          ]
        }
      ]
    }
  ];

  const getFilteredCategories = () => {
    if (!searchQuery.trim()) return categoriesData;

    const query = searchQuery.toLowerCase();

    return categoriesData
      .map((category) => {
        const filteredItems = category.items
          .map((item) => {
            const matchesItemName = item.name.toLowerCase().includes(query);
            const matchesDescription = item.description.toLowerCase().includes(query);
            
            const filteredProducts = item.products.filter((p) =>
              p.name.toLowerCase().includes(query)
            );

            if (matchesItemName || matchesDescription || filteredProducts.length > 0) {
              return {
                ...item,
                products: filteredProducts.length > 0 ? filteredProducts : item.products
              };
            }
            return null;
          })
          .filter((item) => item !== null);

        return {
          ...category,
          items: filteredItems
        };
      })
      .filter((category) => category.items.length > 0);
  };

  const filteredCategories = getFilteredCategories();

  return (
    <>
      <div id="product" className="bg-gray-900 mt-8 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-4">
            <h2 className="text-white font-semibold text-2xl sm:text-3xl text-left sm:text-center tracking-tight">
              Our Products
            </h2>
          </div>
          <div className="flex justify-start sm:justify-center">
            <SearchBar value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
        </div>
      </div>

      {filteredCategories.map((category) => (
        <CategorySection
          key={category.id}
          id={category.id}
          title={category.title}
          items={category.items as any}
        />
      ))}
    </>
  )
}