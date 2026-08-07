import { useState } from "react";
import API from "../services/api";
import "./Chat.css";

interface Message{
    sender:string;
    text:string;
}

export default function Chat(){

    const [input,setInput]=useState("");

    const [messages,setMessages]=useState<Message[]>([]);

    const [loading,setLoading]=useState(false);

    const sendMessage=async()=>{

        if(!input.trim()) return;

        const userMessage={
            sender:"You",
            text:input
        };

        setMessages(prev=>[...prev,userMessage]);

        setLoading(true);

        try{

            const response=await API.get("/ask",{
                params:{
                    message:input
                }
            });

            setMessages(prev=>[
                ...prev,
                {
                    sender:"AI",
                    text:response.data
                }
            ]);

        }catch(error){

            setMessages(prev=>[
                ...prev,
                {
                    sender:"AI",
                    text:"Server Error!"
                }
            ]);

        }

        setInput("");

        setLoading(false);

    };

    return(

        <div className="chat-container">

            <h1>Spring AI ChatBot</h1>

            <div className="chat-box">

                {
                    messages.map((msg,index)=>(
                        <div
                        key={index}
                        className={
                            msg.sender==="You"
                            ?"user"
                            :"ai"
                        }
                        >

                            <b>{msg.sender}</b>

                            <p>{msg.text}</p>

                        </div>
                    ))
                }

                {loading && <p className="typing">AI is typing...</p>}

            </div>

            <div className="input-area">

                <input
                type="text"
                value={input}
                onChange={(e)=>setInput(e.target.value)}
                placeholder="Ask anything..."
                />

                <button onClick={sendMessage}>
                    Send
                </button>

            </div>

        </div>

    )

}