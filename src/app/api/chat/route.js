import { OpenAIEdgeStream } from "openai-edge-stream";
export const runtime = 'edge';

export async function POST(request) {

  try{

    const {message} = await request.json();
    const initialChatMessage = {
      role:"system",
      content:'[{"name":{"en":"Sultan Qaboos Grand Mosque","ar":"جامع السلطان قابوس الأكبر"},"categories":["culture"]},{"name":{"en":"Al Sawadi Beach","ar":"شاطئ السوادي"},"categories":["beach","nature"]},{"name":{"en":"Barka Fish Market","ar":"سوق السمك بركاء"},"categories":["food"]},{"name":{"en":"Al Thowara Hot Spring","ar":"عين الثوارة"},"categories":["nature"]},{"name":{"en":"Hazm Fort","ar":"حصن الحزم"},"categories":["culture"]},{"name":{"en":"Ain Al Thowwarah","ar":"عين الثوارة"},"categories":["nature"]},{"name":{"en":"Wadi Al Hoqain","ar":"وادي الحوقين"},"categories":["nature","mountain"]},{"name":{"en":"Wadi Sahtan","ar":"وادي السحتن"},"categories":["nature","mountain"]},{"name":{"en":"Bait Naaman","ar":"بيت نعمان"},"categories":["culture"]},{"name":{"en":"Sohar Corniche","ar":"كورنيش صحار"},"categories":["beach","nature"]},{"name":{"en":"Khaboura Beach","ar":"شاطئ الخابورة"},"categories":["beach"]},{"name":{"en":"Seeb Fish Market","ar":"سوق السمك السيب"},"categories":["food"]},{"name":{"en":"Ibri Fort","ar":"حصن عبري"},"categories":["culture"]},{"name":{"en":"Bat Tombs","ar":"مقابر بات"},"categories":["culture"]},{"name":{"en":"Al Ayn Tombs","ar":"مقابر العين"},"categories":["culture","nature"]},{"name":{"en":"Ibri Souq","ar":"سوق عبري"},"categories":["food","culture"]},{"name":{"en":"Jebel Kawr","ar":"جبل كور"},"categories":["mountain"]},{"name":{"en":"Wadi Al Ain","ar":"وادي العين"},"categories":["nature"]},{"name":{"en":"Dhahira Desert","ar":"صحراء الظاهرة"},"categories":["desert"]},{"name":{"en":"Al Dhahirah Oasis","ar":"واحة الظاهرة"},"categories":["nature"]},{"name":{"en":"Adam Fort","ar":"حصن آدم"},"categories":["culture"]},{"name":{"en":"Yanqul Fort","ar":"حصن ينقل"},"categories":["culture"]},{"name":{"en":"Wadi Hawasina","ar":"وادي الحواسنة"},"categories":["nature","mountain"]},{"name":{"en":"Jebel Akhdar Dhahira","ar":"الجبل الأخضر الظاهرة"},"categories":["mountain","nature"]},{"name":{"en":"Dank","ar":"ضنك"},"categories":["culture","nature"]},{"name":{"en":"Royal Opera House","ar":"دار الأوبرا السلطانية"},"categories":["culture"]},{"name":{"en":"Muttrah Souq","ar":"سوق مطرح"},"categories":["culture","food"]},{"name":{"en":"Bait Al Zubair Museum","ar":"متحف بيت الزبير"},"categories":["culture"]},{"name":{"en":"National Museum","ar":"المتحف الوطني"},"categories":["culture"]},{"name":{"en":"Qurum Beach","ar":"شاطئ القرم"},"categories":["beach","nature"]},{"name":{"en":"Al Bustan Beach","ar":"شاطئ البستان"},"categories":["beach"]},{"name":{"en":"Yiti Beach","ar":"شاطئ يتي"},"categories":["beach","nature"]} ]',
    }

    const stream = await OpenAIEdgeStream(
      "https://api.openai.com/v1/chat/completions", {
        headers: {
          "content-type": "application/json", 
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
        },
        method: "POST",
        body: JSON.stringify({
          model: "gpt-4",
          // max_tokens: 100,
          temperature: 0.8,
          messages: [initialChatMessage, {content: message, role: "user"}],
          stream: true
        })
      }
    )

    return new Response(stream)
    
  } catch(err) {
    console.log(err);
  }
}