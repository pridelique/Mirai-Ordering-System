"use client"
import { useState, useEffect } from "react"
import SearchBar from "@/components/SearchBar"
import CategorySection from "@/components/CategorySection"
import { useTranslations } from "next-intl"

interface PriceMap {
  [key: string]: number;
}

export default function Product() {
  const [prices, setPrices] = useState<PriceMap>({});
  const [searchQuery, setSearchQuery] = useState("");
  const tNav = useTranslations("Navbar");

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
          image: "/products/cotton_yarn.svg",
          description: "ด้ายฝ้ายธรรมชาติ",
          products: [
            { name: "OE Yarn เบอร์ 7", price: getPrice("OE Yarn เบอร์ 7"), image: "/products/cotton_yarn.svg" },
            { name: "OE Yarn เบอร์ 10", price: getPrice("OE Yarn เบอร์ 10"), image: "/products/cotton_yarn.svg" },
            { name: "Ring Card Yarn เบอร์ 10", price: getPrice("Ring Card Yarn เบอร์ 10"), image: "/products/cotton_yarn.svg" },
            { name: "Ring Card Yarn เบอร์ 20", price: getPrice("Ring Card Yarn เบอร์ 20"), image: "/products/cotton_yarn.svg" },
            { name: "Ring Combed Yarn เบอร์ 30", price: getPrice("Ring Combed Yarn เบอร์ 30"), image: "/products/cotton_yarn.svg" },
            { name: "Ring Combed Yarn เบอร์ 40", price: getPrice("Ring Combed Yarn เบอร์ 40"), image: "/products/cotton_yarn.svg" }
          ]
        },
        {
          name: "Polyester Yarn",
          price: 0,
          image: "/products/polyester_yarn.svg",
          description: "ด้ายโพลีเอสเตอร์",
          products: [
            { name: "NE เบอร์ 20/1", price: getPrice("NE เบอร์ 20/1"), image: "/products/polyester_yarn.svg" },
            { name: "NE เบอร์ 30/1", price: getPrice("NE เบอร์ 30/1"), image: "/products/polyester_yarn.svg" },
            { name: "NE เบอร์ 40/1", price: getPrice("NE เบอร์ 40/1"), image: "/products/polyester_yarn.svg" }
          ]
        },
        {
          name: "Poly DTY Yarn",
          price: 0,
          image: "/products/poly_diy_yarn.svg",
          description: "ด้ายโพลี DTY",
          products: [
            { name: "Poly DTY 50/72", price: getPrice("Poly DIY 50/72"), image: "/products/poly_diy_yarn.svg" },
            { name: "Poly DTY 75/72", price: getPrice("Poly DIY 75/72"), image: "/products/poly_diy_yarn.svg" },
            { name: "Poly DTY 150/144", price: getPrice("Poly DIY 150/144"), image: "/products/poly_diy_yarn.svg" },
            { name: "DTY Doped Dyed 75/72", price: getPrice("DIY Doped Dyed 75/72"), image: "/products/poly_diy_yarn.svg" },
            { name: "DTY Doped Dyed 150/48", price: getPrice("DIY Doped Dyed 150/48"), image: "/products/poly_diy_yarn.svg" }
          ]
        },
        {
          name: "Recycled Yarn (RPET)",
          price: 0,
          image: "/products/RPET.svg",
          description: "ด้ายรีไซเคิล ผลิตจากขวดน้ำ PET Bottle",
          products: [
            { name: "DIY 50/72", price: getPrice("DIY 50/72"), image: "/products/RPET.svg" },
            { name: "DIY 75/72", price: getPrice("DIY 75/72"), image: "/products/RPET.svg" },
            { name: "DIY 75/72/2", price: getPrice("DIY 75/72/2"), image: "/products/RPET.svg" }
          ]
        },
        {
          name: "Functional Yarn",
          price: 0,
          image: "/products/functional_yarn.svg",
          description: "ด้ายพิเศษ",
          products: [
            { name: "Functional Yarn", price: getPrice("Functional Yarn"), image: "/products/functional_yarn.svg" }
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
          image: "/products/woven_fabric.svg",
          description: "ผ้าทอ",
          products: [
            { name: "Woven Fabric", price: getPrice("Woven Fabric"), image: "/products/woven_fabric.svg" }
          ]
        },
        {
          name: "Knitted Fabric",
          price: 0,
          image: "/products/knitted_fabric.svg",
          description: "ผ้าถัก",
          products: [
            { name: "ผ้าเรียบ Poky Single Jersy", price: getPrice("ผ้าเรียบ Poky Single Jersy"), image: "/products/knitted_fabric.svg" },
            { name: "ผ้าจูติ PIQUE", price: getPrice("ผ้าจูติ PIQUE"), image: "/products/pique_fabric.svg" },
            { name: "ผ้าอินเตอร์ล็อค Interlock", price: getPrice("ผ้าอินเตอร์ล็อค Interlock"), image: "/products/knitted_fabric.svg" },
            { name: "ผ้า Drytech (Cotton Poly)", price: getPrice("ผ้า Drytech (Cotton Poly)"), image: "/products/knitted_fabric.svg" }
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
          image: "/products/tshirt.svg",
          description: "เสื้อคอกลม",
          products: [
            { name: "แบบ Cotton", price: getPrice("แบบ Cotton"), image: "/products/tshirt.svg" },
            { name: "แบบ Poly", price: getPrice("แบบ Poly"), image: "/products/tshirt.svg" }
          ]
        },
        {
          name: "Drylux",
          price: 890,
          image: "/products/drytech.svg",
          description: "เสื้อโปโล",
          products: [
            { name: "Drylux เสื้อโปโล", price: getPrice("Drytech เสื้อโปโล"), image: "/products/drytech.svg" }
          ]
        },
        {
          name: "DTY Recycled Clothing",
          price: 890,
          image: "/products/recycled.svg",
          description: "เสื้อโพลีใยยาว รีไซเคิล",
          products: [
            { name: "เสื้อโปโล", price: getPrice("เสื้อโปโล"), image: "/products/recycled.svg" },
            { name: "เสื้อคอกลม", price: getPrice("เสื้อคอกลม"), image: "/products/recycled.svg" }
          ]
        },
        {
          name: "Shirting Uniform",
          price: 890,
          image: "/products/shirting.svg",
          description: "เสื้อเชิ้ต",
          products: [
            { name: "เสื้อเชิ้ต", price: getPrice("เสื้อเชิ้ต"), image: "/products/shirting.svg" }
          ]
        },
        {
          name: "Submilation Clothing",
          price: 890,
          image: "/products/jersey.svg",
          description: "เสื้อพิมพ์ลาย",
          products: [
            { name: "เสื้อพิมพ์ลาย Custom", price: getPrice("เสื้อพิมพ์ลาย Custom"), image: "/products/jersey.svg" }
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

  const jumpLinks = [
    { id: "yarn", key: "products.yarn", tint: "bg-butter hover:bg-butter-deep" },
    { id: "fabric", key: "products.fabric", tint: "bg-lavender hover:bg-lavender-deep" },
    { id: "clothing", key: "products.clothing", tint: "bg-sky hover:bg-sky-deep" },
  ] as const;

  return (
    <>
      <section id="product" className="scroll-mt-24 px-3 pt-3 sm:px-4">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-surface p-7 sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-6xl">
              Our Products
            </h2>
            <SearchBar value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {jumpLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`rounded-full px-4 py-2 text-[13px] font-medium text-ink transition-colors ${link.tint}`}
              >
                {tNav(link.key)}
              </a>
            ))}
          </div>
        </div>
      </section>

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
