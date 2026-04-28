# 🪶 The Apology Generator

> Saying sorry has never been so poetic. Transform your mistakes into heartfelt literary masterpieces.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Hugging Face](https://img.shields.io/badge/%F0%9F%A4%97-Hugging%20Face-orange)

---

## 🌹 What Is This?

The Apology Generator is a literary-themed web application that helps you compose the perfect apology letter. Whether you forgot an important date or said something thoughtless, our "Poet Spirits" will help you express your regret with elegance and depth.

### 🎨 Visual Theme: "Ink & Rose Petals"
- **Aged Parchment Aesthetic**: Soft cream background with subtle textures.
- **Deep Rose Accents**: Primary color palette inspired by dried roses and vintage ink.
- **Animated Quill**: A graceful writing animation that brings your apology to life.
- **Watercolor Washes**: Soft, decorative blobs that add a romantic, literary feel.

---

## ✨ Features

### 🖋️ Three-Step Composition
1. **The Mistake**: Choose from common mishaps or write your own.
2. **The Recipient & Tone**: Tailor the letter for partners, family, friends, or even pets. Choose between sincere, humorous, dramatic, or maximum poetic intensity.
3. **The Poet Spirit**: Select your ghostwriter from a legendary lineup:
   - **Mirza Ghalib**: Profound Urdu ghazals.
   - **Rupi Kaur**: Modern minimalist impact.
   - **Pablo Neruda**: Romantic ocean metaphors.
   - **Rumi**: Sufi spiritual mysticism.
   - **Shakespeare**: Grandiose Elizabethan drama.

### 🤖 AI-Powered Poetry
- Uses the **Hugging Face Inference API** (Mistral-7B-Instruct) for high-quality, free generation.
- Authentically mimics the style and structural nuances of each selected poet.

### 📜 Interactive Letter Experience
- **Parchment Scroll Reveal**: Animated unrolling of your finished letter.
- **Edit & Personalize**: Make final tweaks directly on the parchment.
- **Wax Seal**: Every apology is "Sealed with Regret."
- **Apology Power Score**: A humorous indicator of your apology's potential effectiveness.

### 📸 Share & Save
- **Share Cards**: Generate and download a beautiful parchment-style image for social media.
- **History Drawer**: Keeps track of your last 5 apologies in a persistent local history.
- **Copy to Clipboard**: Quick access to paste your apology anywhere.

### 🎵 Melancholic Soundscape
- Procedurally generated D-minor arpeggios using the **Web Audio API**.
- Mute/Unmute via the 🪶 button.

---

## 🚀 Quick Start

1. **Clone the repo:**
   ```bash
   git clone https://github.com/AmanKtyr/apology-generator.git
   ```
2. **Open `index.html`** in your browser.
3. **Enter your Hugging Face Token** (free to get at [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)).
4. Start writing your masterpiece.

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3 (Vanilla), JavaScript (ES6+).
- **AI**: Hugging Face Inference API (Mistral/Llama).
- **Audio**: Web Audio API (Sine/Sawtooth oscillators).
- **Graphics**: Canvas API for share card generation.
- **Fonts**: Playfair Display, Lora, Noto Nastaliq Urdu.

---

## 📁 Project Structure

```
apologygenerator/
├── index.html    # Core layout & steps
├── style.css     # Visual theme & animations
├── script.js     # Logic, API integration, Audio
└── README.md     # You are here
```

---

## 📄 License

MIT — Apologize freely, but sincerely. 🌹
