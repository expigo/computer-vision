import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, Brain, ExternalLink } from 'lucide-react'
import CodeBlock from '../../components/code/CodeBlock'
import Quiz from '../../components/quiz/Quiz'
import 'katex/dist/katex.min.css'
import { InlineMath, BlockMath } from 'react-katex'

const Module5 = () => {
  const quizQuestions = [
    {
      question: 'What is the main difference between one-stage and two-stage object detectors?',
      options: [
        'One-stage is more accurate',
        'Two-stage first proposes regions, then classifies; one-stage does both simultaneously',
        'One-stage cannot detect multiple objects',
        'Two-stage is always faster'
      ],
      correctAnswer: 1,
      explanation: 'Two-stage detectors (R-CNN family) first generate region proposals, then classify them. One-stage detectors (YOLO, SSD) predict classes and boxes in a single pass, trading some accuracy for speed.'
    },
    {
      question: 'What does IoU (Intersection over Union) measure?',
      options: [
        'Classification accuracy',
        'Overlap between predicted and ground truth boxes',
        'Training loss',
        'Model inference speed'
      ],
      correctAnswer: 1,
      explanation: 'IoU measures the overlap between predicted and ground truth bounding boxes, calculated as: IoU = Area of Overlap / Area of Union.'
    },
    {
      question: 'What is Non-Maximum Suppression (NMS) used for?',
      options: [
        'Increasing detection speed',
        'Removing duplicate detections of the same object',
        'Improving classification accuracy',
        'Data augmentation'
      ],
      correctAnswer: 1,
      explanation: 'NMS removes redundant bounding boxes by keeping only the highest-confidence detection and suppressing overlapping boxes with IoU above a threshold.'
    },
    {
      question: 'What innovation made YOLO particularly fast?',
      options: [
        'Smaller network',
        'Single forward pass predicting all boxes simultaneously',
        'Using CPU instead of GPU',
        'Lower image resolution only'
      ],
      correctAnswer: 1,
      explanation: 'YOLO divides the image into a grid and predicts boxes and classes for all grid cells in a single network pass, making it extremely fast for real-time detection.'
    }
  ]

  const pythonYOLO = `import torch
import cv2
from ultralytics import YOLO  # YOLOv8

# Load pre-trained YOLOv8 model
model = YOLO('yolov8n.pt')  # nano model for speed

# Inference on image
image = cv2.imread('image.jpg')
results = model(image)

# Process results
for result in results:
    boxes = result.boxes  # Bounding boxes
    for box in boxes:
        # Get box coordinates
        x1, y1, x2, y2 = box.xyxy[0].cpu().numpy()
        confidence = box.conf[0].cpu().numpy()
        class_id = int(box.cls[0].cpu().numpy())
        
        # Draw box
        cv2.rectangle(image, (int(x1), int(y1)), (int(x2), int(y2)), (0, 255, 0), 2)
        label = f'{model.names[class_id]} {confidence:.2f}'
        cv2.putText(image, label, (int(x1), int(y1)-10), 
                    cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 2)

cv2.imwrite('detections.jpg', image)

# Real-time video detection
cap = cv2.VideoCapture(0)
while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        break
    
    results = model(frame, stream=True)
    
    for result in results:
        annotated_frame = result.plot()
        cv2.imshow('YOLOv8', annotated_frame)
    
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()`

  const pythonFasterRCNN = `import torch
import torchvision
from torchvision.models.detection import fasterrcnn_resnet50_fpn
from torchvision.models.detection.faster_rcnn import FastRCNNPredictor
import torchvision.transforms as T

# Load pre-trained Faster R-CNN
model = fasterrcnn_resnet50_fpn(pretrained=True)
model.eval()

# For custom dataset, replace the predictor
num_classes = 91  # COCO has 91 classes
in_features = model.roi_heads.box_predictor.cls_score.in_features
model.roi_heads.box_predictor = FastRCNNPredictor(in_features, num_classes)

# Inference
def predict(image_path, threshold=0.5):
    image = Image.open(image_path).convert("RGB")
    transform = T.Compose([T.ToTensor()])
    image_tensor = transform(image).unsqueeze(0)
    
    with torch.no_grad():
        predictions = model(image_tensor)
    
    # Filter by confidence
    boxes = predictions[0]['boxes'][predictions[0]['scores'] > threshold]
    labels = predictions[0]['labels'][predictions[0]['scores'] > threshold]
    scores = predictions[0]['scores'][predictions[0]['scores'] > threshold]
    
    return boxes, labels, scores

# Training on custom dataset
def train_faster_rcnn(train_loader, num_epochs=10):
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    model.to(device)
    
    params = [p for p in model.parameters() if p.requires_grad]
    optimizer = torch.optim.SGD(params, lr=0.005, momentum=0.9, weight_decay=0.0005)
    lr_scheduler = torch.optim.lr_scheduler.StepLR(optimizer, step_size=3, gamma=0.1)
    
    for epoch in range(num_epochs):
        model.train()
        epoch_loss = 0
        
        for images, targets in train_loader:
            images = [img.to(device) for img in images]
            targets = [{k: v.to(device) for k, v in t.items()} for t in targets]
            
            loss_dict = model(images, targets)
            losses = sum(loss for loss in loss_dict.values())
            
            optimizer.zero_grad()
            losses.backward()
            optimizer.step()
            
            epoch_loss += losses.item()
        
        lr_scheduler.step()
        print(f'Epoch {epoch+1}, Loss: {epoch_loss/len(train_loader):.4f}')
    
    return model`

  const pythonNMS = `import numpy as np

def non_max_suppression(boxes, scores, iou_threshold=0.5):
    """
    Apply Non-Maximum Suppression to remove redundant boxes.
    
    Args:
        boxes: numpy array of shape (N, 4) containing [x1, y1, x2, y2]
        scores: numpy array of shape (N,) containing confidence scores
        iou_threshold: IoU threshold for suppression
    
    Returns:
        keep: indices of boxes to keep
    """
    if len(boxes) == 0:
        return []
    
    # Convert to float
    boxes = boxes.astype(np.float32)
    
    # Get coordinates
    x1 = boxes[:, 0]
    y1 = boxes[:, 1]
    x2 = boxes[:, 2]
    y2 = boxes[:, 3]
    
    # Compute areas
    areas = (x2 - x1) * (y2 - y1)
    
    # Sort by scores (descending)
    order = scores.argsort()[::-1]
    
    keep = []
    while order.size > 0:
        # Pick box with highest score
        i = order[0]
        keep.append(i)
        
        # Compute IoU with remaining boxes
        xx1 = np.maximum(x1[i], x1[order[1:]])
        yy1 = np.maximum(y1[i], y1[order[1:]])
        xx2 = np.minimum(x2[i], x2[order[1:]])
        yy2 = np.minimum(y2[i], y2[order[1:]])
        
        w = np.maximum(0, xx2 - xx1)
        h = np.maximum(0, yy2 - yy1)
        intersection = w * h
        
        union = areas[i] + areas[order[1:]] - intersection
        iou = intersection / union
        
        # Keep boxes with IoU below threshold
        inds = np.where(iou <= iou_threshold)[0]
        order = order[inds + 1]
    
    return keep

def compute_iou(box1, box2):
    """Compute IoU between two boxes."""
    x1 = max(box1[0], box2[0])
    y1 = max(box1[1], box2[1])
    x2 = min(box1[2], box2[2])
    y2 = min(box1[3], box2[3])
    
    intersection = max(0, x2 - x1) * max(0, y2 - y1)
    area1 = (box1[2] - box1[0]) * (box1[3] - box1[1])
    area2 = (box2[2] - box2[0]) * (box2[3] - box2[1])
    union = area1 + area2 - intersection
    
    return intersection / union if union > 0 else 0

def compute_map(pred_boxes, pred_scores, pred_labels, gt_boxes, gt_labels, iou_threshold=0.5):
    """
    Compute mean Average Precision (mAP).
    
    Args:
        pred_boxes: List of predicted boxes for each image
        pred_scores: List of scores for each prediction
        pred_labels: List of predicted class labels
        gt_boxes: List of ground truth boxes
        gt_labels: List of ground truth labels
        iou_threshold: IoU threshold for matching
    
    Returns:
        mAP: mean Average Precision across all classes
    """
    # Implementation of mAP calculation
    # Typically involves computing precision-recall curves per class
    pass  # Full implementation would be extensive`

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
            <h1 className="text-4xl font-bold">Module 5</h1>
          </div>
          <h2 className="text-3xl font-bold">Object Detection & Recognition</h2>
          <p className="text-xl text-primary-100 mt-2">
            R-CNN family, YOLO, SSD, evaluation metrics, and modern detectors
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">Introduction</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Object detection extends classification by localizing objects with bounding boxes. Modern detectors
            must balance speed and accuracy for applications from autonomous vehicles to surveillance.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            1. Two-Stage Detectors (R-CNN Family)
          </h2>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">R-CNN (2014)</h4>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>Selective search generates ~2000 region proposals</li>
                <li>Warp each region to fixed size</li>
                <li>Extract CNN features (AlexNet)</li>
                <li>SVM classifies each region</li>
              </ol>
              <p className="text-sm text-gray-500 mt-2">Slow: ~47 seconds per image</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Fast R-CNN (2015)</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Process entire image with CNN once</li>
                <li>ROI pooling extracts features for each proposal</li>
                <li>Unified network for classification and bbox regression</li>
              </ul>
              <p className="text-sm text-gray-500 mt-2">Faster: ~2 seconds per image</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Faster R-CNN (2015)</h4>
              <p className="text-gray-700 mb-3">Introduces Region Proposal Network (RPN):</p>
              <BlockMath math="\text{RPN: CNN} \rightarrow \text{Proposals} \rightarrow \text{Classifier}" />
              <ul className="list-disc list-inside space-y-2 text-gray-700 mt-3">
                <li>RPN shares conv features with detector</li>
                <li>Anchor boxes at multiple scales and ratios</li>
                <li>End-to-end training</li>
              </ul>
              <p className="text-sm text-gray-500 mt-2">Real-time capable: ~200ms per image</p>
            </div>
          </div>

          <CodeBlock code={pythonFasterRCNN} language="python" title="faster_rcnn.py" />
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            2. One-Stage Detectors (YOLO & SSD)
          </h2>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6 rounded">
            <h4 className="font-bold text-lg mb-2">YOLO (You Only Look Once)</h4>
            <p className="mb-3">Frames detection as a regression problem:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Divides image into S×S grid</li>
              <li>Each cell predicts B bounding boxes + confidence</li>
              <li>Each cell predicts C class probabilities</li>
              <li>Single network pass → extremely fast</li>
            </ul>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg shadow">
              <h5 className="font-bold mb-2">YOLOv1-v3</h5>
              <p className="text-sm">Original YOLO, multi-scale predictions, feature pyramid</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h5 className="font-bold mb-2">YOLOv4-v7</h5>
              <p className="text-sm">CSPNet, PANet, various optimizations</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h5 className="font-bold mb-2">YOLOv8</h5>
              <p className="text-sm">Latest, anchor-free, improved architecture</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h4 className="font-bold text-lg mb-3">SSD (Single Shot Detector)</h4>
            <ul className="list-disc list-inside space-y-2">
              <li>Multi-scale feature maps for detecting different sizes</li>
              <li>Default boxes (anchors) at each location</li>
              <li>Faster than two-stage, more accurate than early YOLO</li>
            </ul>
          </div>

          <CodeBlock code={pythonYOLO} language="python" title="yolo_detection.py" />
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            3. Evaluation Metrics
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h4 className="font-bold text-lg mb-3">Intersection over Union (IoU)</h4>
            <BlockMath math="IoU = \frac{\text{Area of Overlap}}{\text{Area of Union}}" />
            <div className="grid md:grid-cols-3 gap-4 mt-4">
              <div className="bg-green-50 p-3 rounded">
                <p className="font-bold">IoU &gt; 0.7</p>
                <p className="text-sm">Good detection</p>
              </div>
              <div className="bg-yellow-50 p-3 rounded">
                <p className="font-bold">0.5 &lt; IoU &lt; 0.7</p>
                <p className="text-sm">Acceptable</p>
              </div>
              <div className="bg-red-50 p-3 rounded">
                <p className="font-bold">IoU &lt; 0.5</p>
                <p className="text-sm">Poor detection</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h4 className="font-bold text-lg mb-3">Mean Average Precision (mAP)</h4>
            <p className="text-gray-700 mb-3">Primary metric for object detection:</p>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Compute precision-recall curve for each class</li>
              <li>Calculate Average Precision (AP) = area under PR curve</li>
              <li>mAP = mean of APs across all classes</li>
            </ol>
            <div className="mt-4 bg-gray-100 p-4 rounded">
              <p className="font-bold">Common variants:</p>
              <ul className="text-sm space-y-1 mt-2">
                <li>• mAP@0.5: IoU threshold = 0.5</li>
                <li>• mAP@0.5:0.95: Average over IoU 0.5 to 0.95 (COCO metric)</li>
              </ul>
            </div>
          </div>

          <CodeBlock code={pythonNMS} language="python" title="nms_evaluation.py" />
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            4. Modern Architectures
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">EfficientDet</h4>
              <p className="text-sm text-gray-700">Compound scaling, BiFPN, achieves SOTA efficiency</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">DETR (Detection Transformer)</h4>
              <p className="text-sm text-gray-700">Transformer-based, set prediction, no NMS needed</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">CenterNet</h4>
              <p className="text-sm text-gray-700">Anchor-free, detects centers and sizes</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">RetinaNet</h4>
              <p className="text-sm text-gray-700">Focal loss to handle class imbalance</p>
            </div>
          </div>
        </section>

        <Quiz questions={quizQuestions} title="Module 5 Quiz" />

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">Resources</h2>
          <div className="bg-gray-100 rounded-lg p-6">
            <ul className="space-y-3">
              <li>
                <a href="https://arxiv.org/abs/1506.01497" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  Faster R-CNN Paper
                </a>
              </li>
              <li>
                <a href="https://arxiv.org/abs/1506.02640" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  YOLO: You Only Look Once
                </a>
              </li>
              <li>
                <a href="https://github.com/ultralytics/ultralytics" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  YOLOv8 GitHub Repository
                </a>
              </li>
            </ul>
          </div>
        </section>

        <div className="flex justify-between items-center pt-8 border-t-2 border-gray-200">
          <Link to="/module/4" className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Previous: Deep Learning</span>
          </Link>
          <Link to="/module/6" className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            <span>Next: Segmentation</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Module5
