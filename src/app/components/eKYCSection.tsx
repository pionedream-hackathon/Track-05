"use client";

import { Button } from "@/components/ui/button";
import { useAppKit, useAppKitAccount } from "@reown/appkit/react";
import React, { useState } from "react";

export default function KycForm() {
  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();
  const [formData, setFormData] = useState({
    name: "",
    idNumber: "",
    photo: null,
  });

  const handleInputChange = (e: any) => {
    const { name, value, files } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    // TODO: Gửi dữ liệu form tới backend để xử lý eKYC off-chain (OCR, Face ID) [cite: 198, 254]
    // Backend sau khi xác minh sẽ tạo Verifiabl e Credential (VC) [cite: 255]
    // và trả về hash để lưu trữ on-chain
    console.log("Dữ liệu gửi đi:", formData);
    alert("Thông tin của bạn đã được gửi. Vui lòng chờ xác minh.");
  };

  const onConnect = () => {
    open();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-8 border rounded-lg shadow-md max-w-md mx-auto"
    >
      <Button
        onClick={onConnect}
        className="md:text-base text-sm cursor-pointer font-semibold rounded-lg mb-4 bg-blue-600 hover:bg-blue-700 text-white"
        variant={isConnected ? "default" : "secondary"}
      >
        {isConnected && address
          ? `${address.slice(0, 6)}...${address.slice(-4)}`
          : "Connect Wallet"}
      </Button>
      <h2 className="text-2xl font-semibold mb-6">Xác minh danh tính (eKYC)</h2>
      <div className="mb-4">
        <label htmlFor="name" className="block text-gray-700 font-bold mb-2">
          Họ và tên
        </label>
        <input
          type="text"
          id="name"
          name="name"
          onChange={handleInputChange}
          className="w-full px-3 py-2 border rounded-md"
          required
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="idNumber"
          className="block text-gray-700 font-bold mb-2"
        >
          Số CCCD/CMND
        </label>
        <input
          type="text"
          id="idNumber"
          name="idNumber"
          onChange={handleInputChange}
          className="w-full px-3 py-2 border rounded-md"
          required
        />
      </div>
      <div className="mb-6">
        <label htmlFor="photo" className="block text-gray-700 font-bold mb-2">
          Ảnh chân dung
        </label>
        <input
          type="file"
          id="photo"
          name="photo"
          onChange={handleInputChange}
          className="w-full"
          required
        />
      </div>
      <button
        type="submit"
        className="w-full bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
      >
        Gửi xác minh
      </button>
    </form>
  );
}
