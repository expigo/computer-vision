import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, Brain, ExternalLink } from 'lucide-react'
import CodeBlock from '../../components/code/CodeBlock'
import Quiz from '../../components/quiz/Quiz'
import 'katex/dist/katex.min.css'
import { InlineMath, BlockMath } from 'react-katex'

const Module9 = () => {
  const quizQuestions = [
    {
      question: 'What makes Vision Transformers (ViT) different from CNNs?',
      options: [
        'They use more layers',
        'They process images as sequences of patches with self-attention',
        'They are always smaller',
        'They only work on small images'
      ],
      correctAnswer: 1,
      explanation: 'ViT treats images as sequences of patches and uses transformer self-attention mechanisms instead of convolutions to capture long-range dependencies.'
    },
    {
      question: 'What is the main application of GANs in computer vision?',
      options: [
        'Object detection only',
        'Image classification',
        'Image generation and synthesis',
        'Edge detection'
      ],
      correctAnswer: 2,
      explanation: 'GANs excel at generating realistic images through adversarial training between a generator and discriminator, used for synthesis, style transfer, super-resolution, and more.'
    },
    {
      question: 'What advantage does self-supervised learning offer?',
      options: [
        'No need for GPUs',
        'Learns from unlabeled data',
        'Always faster training',
        'Smaller models'
      ],
      correctAnswer: 1,
      explanation: 'Self-supervised learning creates pseudo-labels from the data itself, enabling learning from vast amounts of unlabeled images without manual annotation.'
    },
    {
      question: 'What does NeRF (Neural Radiance Fields) represent?',
      options: [
        'A type of CNN',
        'Continuous 3D scene representation using neural networks',
        'Object detector',
        'Segmentation method'
      ],
      correctAnswer: 1,
      explanation: 'NeRF represents scenes as continuous 5D radiance fields (position + viewing direction → color + density), enabling novel view synthesis from multi-view images.'
    }
  ]

  const pythonCode = `import torch
import torch.nn as nn
from transformers import ViTForImageClassification

# Vision Transformer
model = ViTForImageClassification.from_pretrained('google/vit-base-patch16-224')
outputs = model(images)
predictions = outputs.logits.argmax(dim=-1)

# Simple GAN Architecture
class Generator(nn.Module):
    def __init__(self, latent_dim=100):
        super().__init__()
        self.model = nn.Sequential(
            nn.Linear(latent_dim, 256),
            nn.ReLU(),
            nn.Linear(256, 512),
            nn.ReLU(),
            nn.Linear(512, 1024),
            nn.ReLU(),
            nn.Linear(1024, 28*28),
            nn.Tanh()
        )
    
    def forward(self, z):
        return self.model(z).view(-1, 1, 28, 28)

class Discriminator(nn.Module):
    def __init__(self):
        super().__init__()
        self.model = nn.Sequential(
            nn.Linear(28*28, 512),
            nn.LeakyReLU(0.2),
            nn.Linear(512, 256),
            nn.LeakyReLU(0.2),
            nn.Linear(256, 1),
            nn.Sigmoid()
        )
    
    def forward(self, x):
        return self.model(x.view(-1, 28*28))

# Self-Supervised Learning (SimCLR-style)
class ContrastiveLearning(nn.Module):
    def __init__(self, encoder, projection_dim=128):
        super().__init__()
        self.encoder = encoder
        self.projection = nn.Sequential(
            nn.Linear(512, 512),
            nn.ReLU(),
            nn.Linear(512, projection_dim)
        )
    
    def forward(self, x1, x2):
        # Two augmented views
        z1 = self.projection(self.encoder(x1))
        z2 = self.projection(self.encoder(x2))
        return z1, z2

# Diffusion Models (simplified)
def diffusion_forward(x0, t, beta):
    """Add noise to image."""
    noise = torch.randn_like(x0)
    alpha = 1 - beta
    alpha_bar = torch.cumprod(alpha, dim=0)[t]
    return torch.sqrt(alpha_bar) * x0 + torch.sqrt(1 - alpha_bar) * noise

# CLIP (Contrastive Language-Image Pretraining)
from transformers import CLIPProcessor, CLIPModel

model = CLIPModel.from_pretrained("openai/clip-vit-base-patch32")
processor = CLIPProcessor.from_pretrained("openai/clip-vit-base-patch32")

inputs = processor(text=["a photo of a cat", "a photo of a dog"], 
                   images=image, return_tensors="pt", padding=True)
outputs = model(**inputs)
logits_per_image = outputs.logits_per_image
probs = logits_per_image.softmax(dim=1)`

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <div className="flex items-center space-x-3 mb-4">
            <BookOpen className="w-10 h-10" />
            <h1 className="text-4xl font-bold">Module 9</h1>
          </div>
          <h2 className="text-3xl font-bold">Advanced Topics</h2>
          <p className="text-xl text-primary-100 mt-2">
            Vision Transformers, GANs, self-supervised learning, NeRF, and latest research
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">Introduction</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Modern computer vision is rapidly evolving with transformers, generative models, self-supervised
            approaches, and neural scene representations pushing the boundaries of what's possible.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            1. Vision Transformers
          </h2>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded mb-6">
            <h4 className="font-bold text-lg mb-2">ViT Architecture</h4>
            <ol className="list-decimal list-inside space-y-2">
              <li>Split image into fixed-size patches (e.g., 16×16)</li>
              <li>Linearly embed each patch</li>
              <li>Add positional embeddings</li>
              <li>Apply transformer encoder</li>
              <li>Classify using [CLS] token</li>
            </ol>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3">ViT Variants</h4>
              <ul className="text-sm space-y-2">
                <li>• <strong>DeiT:</strong> Data-efficient training</li>
                <li>• <strong>Swin:</strong> Hierarchical, shifted windows</li>
                <li>• <strong>BEiT:</strong> BERT-style pretraining</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3">Detection</h4>
              <ul className="text-sm space-y-2">
                <li>• <strong>DETR:</strong> End-to-end detection</li>
                <li>• <strong>Deformable DETR:</strong> Efficient attention</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            2. Generative Models
          </h2>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">GANs (Generative Adversarial Networks)</h4>
              <p className="mb-3">Adversarial training:</p>
              <BlockMath math="\min_G \max_D V(D,G) = \mathbb{E}_{x}[\log D(x)] + \mathbb{E}_{z}[\log(1-D(G(z)))]" />
              <ul className="list-disc list-inside space-y-2 mt-3">
                <li>StyleGAN: High-quality face generation</li>
                <li>CycleGAN: Unpaired image-to-image translation</li>
                <li>Pix2Pix: Paired image translation</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Diffusion Models</h4>
              <p className="text-gray-700 mb-3">
                Gradually denoise from pure noise to generate images. DALL-E 2, Stable Diffusion, Imagen.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            3. Self-Supervised Learning
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg shadow">
              <h5 className="font-bold mb-2">SimCLR</h5>
              <p className="text-sm">Contrastive learning with augmentations</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h5 className="font-bold mb-2">MoCo</h5>
              <p className="text-sm">Momentum contrast with memory bank</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h5 className="font-bold mb-2">MAE</h5>
              <p className="text-sm">Masked Autoencoder for images</p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            4. Neural 3D Representations
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h4 className="font-bold text-lg mb-3">NeRF (Neural Radiance Fields)</h4>
            <p className="mb-3">Represents scenes as continuous functions:</p>
            <BlockMath math="F_\Theta: (x, y, z, \theta, \phi) \rightarrow (r, g, b, \sigma)" />
            <ul className="list-disc list-inside space-y-2">
              <li>Novel view synthesis from sparse views</li>
              <li>Instant-NGP: Real-time NeRF</li>
              <li>Mip-NeRF: Anti-aliased NeRF</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            5. Foundation Models
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3">CLIP</h4>
              <p className="text-sm">Contrastive language-image pretraining, zero-shot classification</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3">SAM (Segment Anything)</h4>
              <p className="text-sm">Promptable segmentation model trained on 1B+ masks</p>
            </div>
          </div>

          <CodeBlock code={pythonCode} language="python" title="advanced_cv.py" />
        </section>

        <Quiz questions={quizQuestions} title="Module 9 Quiz" />

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">Resources</h2>
          <div className="bg-gray-100 rounded-lg p-6">
            <ul className="space-y-3">
              <li>
                <a href="https://arxiv.org/abs/2010.11929" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  An Image is Worth 16x16 Words (ViT Paper)
                </a>
              </li>
              <li>
                <a href="https://arxiv.org/abs/2003.08934" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  NeRF: Representing Scenes as Neural Radiance Fields
                </a>
              </li>
              <li>
                <a href="https://arxiv.org/abs/2103.00020" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  CLIP: Learning Transferable Visual Models
                </a>
              </li>
              <li>
                <a href="https://segment-anything.com/" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  Segment Anything Model (SAM)
                </a>
              </li>
            </ul>
          </div>
        </section>

        <div className="flex justify-between items-center pt-8 border-t-2 border-gray-200">
          <Link to="/module/8" className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Previous: Motion & Tracking</span>
          </Link>
          <Link to="/" className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            <span>Back to Home</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Module9
